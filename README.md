# Code Challenge — How It Works

A deep-dive into the data flow, hooks architecture, and performance patterns across the assets table, detail page, and bidasks table.

---

## Overview

The app has two main views:

**Assets List** (`/`) — 4 columns from 2 API sources:

| Column           | Source  | API Endpoint |
| ---------------- | ------- | ------------ |
| `trade_symbol`   | Assets  | `GET /assets`|
| `title`          | Assets  | `GET /assets`|
| `close_price`    | Trades  | `GET /trades`|
| `trading_value`  | Trades  | `GET /trades`|

**Asset Detail** (`/assets/[id]`) — asset info, trade data, and bidasks table, all matched by entity ID.

Both views use **extracted custom hooks** for their data logic:

| Hook                        | Purpose                                     | Used In              |
| --------------------------- | ------------------------------------------- | -------------------- |
| `useMergedAssetsRows`       | Merge assets + trades, filter, sort         | `AssetsTable`        |
| `useExtractBidaskOrders`    | Extract orders from bidasks by entity ID    | `BidasksTable`       |

---

## 1. Fetching Data

Two Redux Toolkit Query hooks fire in parallel:

```ts
const { data: assetsData, isLoading, isError } = useGetAssetsQuery();
const { data: tradesData } = useGetTradesQuery();
```

Each returns a paginated response shaped as `{ items: T[] }`.

---

## 2. The `tradesMap` — Building a Lookup Table

### The Problem

`assetsData.items` is an array of assets. `tradesData.items` is an array of trades. They share a common key — `entity.id` — but there's no direct reference between them.

### The Solution

Convert the trades array into a **`Map<string, {...}>`** for instant O(1) lookups. This logic lives in `hooks/useMergedAssetsRows.ts`:

```ts
const tradesMap = useMemo(() => {
  const map = new Map<string, { close_price: number; trading_value: number }>();
  for (const trade of tradesData?.items ?? []) {
    map.set(trade.entity.id, {
      close_price: trade.value.close_price,
      trading_value: trade.value.value,
    });
  }
  return map;
}, [tradesData]);
```

### Before → After

```
Trades Array (before):
[
  { entity: { id: "A" }, value: { close_price: 100, value: 5000 } },
  { entity: { id: "B" }, value: { close_price: 200, value: 8000 } },
]

Map (after):
"A" → { close_price: 100, trading_value: 5000 }
"B" → { close_price: 200, trading_value: 8000 }
```

### Why a Map?

| Approach       | Lookup Cost     | Total Cost (n assets, m trades) |
| -------------- | --------------- | ------------------------------- |
| Array `find()` | O(m) per lookup | O(n × m)                        |
| `Map.get()`    | O(1) per lookup | O(n + m)                        |

For 500 assets × 500 trades: **250,000 vs 1,000 operations**. See [Section 6 — Big O Notation](#6-big-o-notation--understanding-time-complexity) for a detailed breakdown of why this matters.

---

## 3. The `rows` — Merging, Filtering & Sorting

This entire pipeline lives in `hooks/useMergedAssetsRows.ts` and is used by `AssetsTable` as a single hook call:

```ts
const rows = useMergedAssetsRows(assetsData, tradesData, search);
```

The hook internally runs three steps:

```ts
const rows = useMemo(() => {
  const query = search.trim().toLowerCase();

  return (assetsData?.items ?? [])
    .map((asset) => {          // Step A: Merge
      const trade = tradesMap.get(asset.entity.id);
      return {
        ...asset,
        close_price: trade?.close_price ?? null,
        trading_value: trade?.trading_value ?? null,
      };
    })
    .filter((row) => {         // Step B: Search
      if (!query) return true;
      return (
        (row.value.trade_symbol ?? "").toLowerCase().includes(query) ||
        (row.value.title ?? "").toLowerCase().includes(query)
      );
    })
    .sort((a, b) => Number(a.id) - Number(b.id));  // Step C: Sort
}, [assetsData, tradesMap, search]);
```

### Step A — Data Merge

Each asset is spread (`...asset`) and extended with the looked-up trade data:

```
Asset:   { entity: { id: "A" }, value: { trade_symbol: "فولاد", title: "فولاد مبارکه" } }
Trade:   { close_price: 100, trading_value: 5000 }
                              ↓
Merged:  { ...asset, close_price: 100, trading_value: 5000 }
```

If no trade is found for an asset, `?? null` ensures the columns render as empty.

### Step B — Search / Filter

Driven by a `search` query param from the URL (`?q=...`):

```ts
const search = searchParams.get("q") ?? "";
```

The filter checks **both** `trade_symbol` and `title`, case-insensitively. This means typing "فولاد" in the search bar matches any row where either column contains that text.

| `search` value | `trade_symbol` match? | `title` match? | Included? |
| -------------- | --------------------- | -------------- | --------- |
| `"فولاد"`      | ✅ `"فولاد"`          | ✅              | ✅        |
| `"سهام"`       | ❌                    | ✅ `"سهامی"`    | ✅        |
| `"xyz"`        | ❌                    | ❌              | ❌        |

### Step C — Sort by ID

```ts
.sort((a, b) => Number(a.id) - Number(b.id))
```

A numeric ascending sort on `id`. The `id` field is a string (e.g. `"123"`), so `Number()` converts it for correct numeric ordering.

---

## 4. `useMemo` — Performance Guarantees

Both `tradesMap` and `rows` are wrapped in `useMemo`:

```ts
const tradesMap = useMemo(() => { ... }, [tradesData]);
const rows       = useMemo(() => { ... }, [assetsData, tradesMap, search]);
```

### What this prevents

Without `useMemo`, **every re-render** (e.g. typing in search, parent re-render) would:
1. Rebuild the entire trades Map (loop + set for every trade)
2. Re-merge every asset with its trade (map + spread for every asset)
3. Re-filter every row (includes() check for every row)
4. Re-sort every row (comparison for every pair)

### When it recalculates

| Memo         | Recalculates When             |
| ------------ | ----------------------------- |
| `tradesMap`  | `tradesData` changes          |
| `rows`       | `assetsData`, `tradesMap`, or `search` changes |

If none of these dependencies changed, the previous result is reused — **zero work**.

### Cost per keystroke

Typing a search query only re-runs the `rows` memo (filter + sort). The `tradesMap` memo is skipped entirely because `tradesData` didn't change.

---

## 5. Data Flow Diagram

```
GET /assets          GET /trades
    │                     │
    ▼                     ▼
 assetsData          tradesData
    │                     │
    │              ┌──────┘
    │              ▼
    │         tradesMap  (Map<id, {close_price, trading_value}>)
    │              │
    └──────┬───────┘
           ▼
        .map()        ← merge asset + trade data
           │
           ▼
        .filter()     ← apply search query
           │
           ▼
        .sort()       ← sort by id ascending
           │
           ▼
         rows  →  passed to <VirtualTable />
```

> **Performance note:** Each arrow in this diagram has a cost. See [Section 6 — Big O Notation](#6-big-o-notation--understanding-time-complexity) for the full breakdown.

---

## 6. Big O Notation — Understanding Time Complexity

Big O notation describes **how the number of operations grows** as the input size increases. It answers: *"If I double the data, how much slower does this get?"*

### Common Complexities

| Big O         | Name              | Growth        | Example                                    |
| ------------- | ----------------- | ------------- | ------------------------------------------ |
| `O(1)`        | Constant          | Flat          | `Map.get()`, array index access `arr[5]`   |
| `O(log n)`    | Logarithmic       | Very slow     | Binary search, balanced tree lookup         |
| `O(n)`        | Linear            | Proportional  | `Array.find()`, single loop                 |
| `O(n log n)`  | Linearithmic     | Moderate      | Efficient sorting (merge sort, quicksort)   |
| `O(n²)`       | Quadratic         | Explosive     | Nested loops, bubble sort                   |
| `O(2ⁿ)`       | Exponential       | Unusable      | Brute-force subsets                         |

### Visualized

```
n = input size (e.g. number of rows)

O(1)        ■
O(log n)    ■■
O(n)        ■■■■■■■■■■
O(n log n)  ■■■■■■■■■■■■■■■
O(n²)       ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
```

### Applied to This Project

#### Building `tradesMap` — O(m)

```ts
for (const trade of tradesData?.items ?? []) {
  map.set(trade.entity.id, ...);  // O(1) per insertion
}
```

One loop through `m` trades. Each `Map.set()` is O(1). **Total: O(m).**

#### Merging rows — O(n)

```ts
assetsData.items.map((asset) => {
  const trade = tradesMap.get(asset.entity.id);  // O(1) per lookup
});
```

One loop through `n` assets. Each `Map.get()` is O(1). **Total: O(n).**

#### Naive approach (without Map) — O(n × m)

```ts
assetsData.items.map((asset) => {
  const trade = tradesData.items.find((t) => t.entity.id === asset.entity.id);  // O(m)
});
```

For each of the `n` assets, `find()` scans up to `m` trades. **Total: O(n × m).**

#### Comparison at scale

| Rows  | O(n + m) with Map | O(n × m) without Map | Speedup    |
| ----- | ----------------- | -------------------- | ---------- |
| 100   | 200 ops           | 10,000 ops           | 50×        |
| 500   | 1,000 ops         | 250,000 ops          | 250×       |
| 1,000 | 2,000 ops         | 1,000,000 ops        | 500×       |
| 5,000 | 10,000 ops        | 25,000,000 ops       | 2,500×     |

#### Filter (search) — O(n)

```ts
.filter((row) => {
  return row.value.trade_symbol.includes(query) ||
         row.value.title.includes(query);
});
```

Checks each row once. `String.includes()` is O(k) where k is the string length, but since string length is bounded by a small constant, it's effectively O(n) overall.

#### Sort — O(n log n)

```ts
.sort((a, b) => Number(a.id) - Number(b.id));
```

JavaScript's `Array.sort()` uses TimSort (or equivalent), which is O(n log n). This is the most expensive operation in the pipeline — but unavoidable for sorting.

### Total Pipeline Cost

```
tradesMap:  O(m)           ← build lookup table
merge:      O(n)           ← merge assets + trades
filter:     O(n)           ← search
sort:       O(n log n)     ← sort by id
                       ─────────────
Total:      O(m + n log n)
```

Without the Map optimization it would be:

```
merge:      O(n × m)       ← nested loop
filter:     O(n)
sort:       O(n log n)
                       ─────────────
Total:      O(n × m + n log n)   ← significantly worse
```

### Key Takeaways

1. **`Map.get()` is O(1)** — a hash table lookup is constant time regardless of size
2. **`Array.find()` is O(m)** — it scans the array linearly until it finds a match
3. **Building the Map costs O(m) once**, but saves O(m) **per lookup** for every subsequent access
4. **`useMemo` ensures we pay these costs only when data changes**, not on every render

---

## 7. Virtual Table Rendering

The merged `rows` are passed to `<VirtualTable>`, which uses `@tanstack/react-virtual` for windowed rendering:

- Only visible rows (+ an `overscan` buffer) are rendered in the DOM
- A spacer `<tr>` at the top and bottom maintains correct scroll height
- Each row's `<td>` cells are rendered via `flexRender()`, which calls the `cell` function from each column definition

---

## 8. Column Definitions

```ts
const columns = [
  columnHelper.accessor((row) => row.value.trade_symbol, { ... }),  // blue text via cell()
  columnHelper.accessor((row) => row.value.title, { ... }),
  columnHelper.accessor("close_price", { ... }),                    // locale-formatted
  columnHelper.accessor("trading_value", { ... }),                  // locale-formatted
];
```

- The first two columns use **inline accessors** to reach into `row.value.*`
- The last two use **string accessors** (`"close_price"`) that match the merged `rows` shape directly
- Numeric columns pass `locale="fa-IR"` to `<CellControl>` for Persian number formatting

---

## 9. Detail Page — Asset by ID

**Route:** `/assets/[id]` — file at `app/assets/[id]/page.tsx`

When you click a row in the assets table, you navigate to this page. It shows asset info, trade data, and a bidasks table — all matched by ID.

### Fetching the Asset

The page fetches the **full asset list** and filters client-side by URL param:

```ts
const params = useParams();
const id = params.id as string;

const { data: assetsData } = useGetAssetsQuery();

const asset = useMemo(() => {
  const items = assetsData?.items ?? [];
  return items.find((item) => String(item.id) === id) ?? null;
}, [assetsData, id]);
```

> **Note:** The `id` here is `item.id` (top-level), **not** `item.entity.id`. This is a different key than what trades/bidasks use.

### Matching the Trade

Once the asset is found, its `entity.id` is used to find the matching trade:

```ts
const { data: tradesData } = useGetTradesQuery();

const trade = useMemo(() => {
  if (!asset) return null;
  const items = tradesData?.items ?? [];
  const matched = items.find(
    (item) => String(item.entity.id) === String(asset.entity.id)
  );
  return matched?.value ?? null;
}, [tradesData, asset]);
```

The matched trade's `.value` object provides: `close_price`, `high_price`, `low_price`, `open_price`, `real_close_price`, `volume`, `value`.

### Matching the Bidasks

The asset's `entity.id` is passed as a prop to `<BidasksTable>`:

```tsx
<BidasksTable assetId={String(asset.entity.id)} />
```

Inside the component, the `useExtractBidaskOrders` hook handles the lookup:

```ts
const orders = useExtractBidaskOrders(bidasksData, assetId);
```

The hook internally does:

```ts
const items = bidasksData?.items ?? [];
const matched = items.find((item) => String(item.entity.id) === assetId);
return matched?.value?.orders ?? [];
```

The matched bidask item's `.value.orders` is an array of `BidAskOrder` objects.

### ID Matching Summary

| Data    | What We Match On       | Comparison                                        |
| ------- | ---------------------- | ------------------------------------------------- |
| Asset   | `item.id` (top-level)  | `String(item.id) === id` (URL param)              |
| Trade   | `entity.id`            | `String(item.entity.id) === String(asset.entity.id)` |
| BidAsk  | `entity.id`            | `String(item.entity.id) === assetId` (prop)       |

> **Key insight:** Assets use `id` to find themselves, but trades and bidasks use `entity.id` to find their parent asset. This is a consistent pattern across both the list table and the detail page.

---

## 10. Bidasks Table — How It Works

**File:** `components/bidasks-table.tsx`

The component is clean — all data logic is delegated to `useExtractBidaskOrders`:

```ts
export function BidasksTable({ assetId }: { assetId: string }) {
  const { data: bidasksData } = useGetBidAsksQuery();
  const orders = useExtractBidaskOrders(bidasksData, assetId);
  // ... render VirtualTable with orders
}
```

### Data Shape

Each bidask item from the API has this structure:

```
BidAskItem:
  entity.id        → matches the asset's entity.id
  value.orders[]   → array of BidAskOrder objects

BidAskOrder:
  order_rank       → order level (1, 2, 3, ...)
  bid_count        → number of buy orders
  bid_volume       → total buy volume
  bid_price        → buy price
  ask_count        → number of sell orders
  ask_volume       → total sell volume
  ask_price        → sell price
```

### Column Definitions

Only **2 of 7** available fields are displayed:

```ts
const columns = [
  columnHelper.accessor("order_rank", { header: "دستور" }),   // Order level
  columnHelper.accessor("bid_count",  { header: "تعداد" }),   // Buy count
];
```

### Full Data Flow

```
GET /bidasks
     │
     ▼
 bidasksData.items: [ {entity.id: "A", value: {orders: [...]}}, ... ]
     │
     ▼
 items.find(item => String(item.entity.id) === assetId)
     │
     ▼
 matched.value.orders: [ {order_rank: 1, bid_count: 50}, ... ]
     │
     ▼
  <VirtualTable data={orders} columns={[order_rank, bid_count]} />
```

---

## 11. Custom Hooks — Extracting Data Logic

All data lookup, merge, and extraction logic is extracted into custom hooks in `hooks/`:

```
hooks/
├── useDebouncer.ts                 # debounce utilities
├── useMergedAssetsRows.ts          # merge assets + trades, filter, sort
├── useMergedAssetsRows.spec.ts     # vitest tests
├── useExtractBidaskOrders.ts       # extract bidask orders by entity.id
└── useExtractBidaskOrders.spec.ts  # vitest tests
```

### `useMergedAssetsRows`

```ts
function useMergedAssetsRows(
  assetsData: { items: AssetItem[] } | undefined,
  tradesData: TradeListResponse | undefined,
  search: string
): AssetRow[]
```

**What it does:** Builds a `tradesMap` (O(1) lookup), merges each asset with its trade data, filters by search query, and sorts by ID.

**Used by:** `AssetsTable` — one line replaces 30 lines of inline logic.

### `useExtractBidaskOrders`

```ts
function useExtractBidaskOrders(
  bidasksData: BidAskListResponse | undefined,
  assetId: string
): BidAskOrder[]
```

**What it does:** Finds the bidask item matching `assetId` by `entity.id` and returns its `orders` array.

**Used by:** `BidasksTable` — replaces the inline `extractOrders` function + `useMemo`.

### Why Extract Hooks?

| Before                           | After                               |
| -------------------------------- | ----------------------------------- |
| Data logic mixed into components | Components only render              |
| Logic duplicated across files    | Single source of truth              |
| Hard to test in isolation        | Hooks are independently testable    |
| 80+ line components              | ~50 line components                 |

---

## 12. Testing with Vitest

The project uses **Vitest** for unit testing the pure logic extracted from hooks.

### Running Tests

```bash
npm test            # run once
npm run test:watch  # watch mode
```

### Testing Strategy

Each hook exports a **pure function** alongside the React hook. The pure function contains the actual logic and is independently testable without React:

| Hook                        | Pure Function Exported   | Tests                     |
| --------------------------- | ------------------------ | ------------------------- |
| `useMergedAssetsRows`       | `buildTradesMap`         | Map construction          |
|                             | `mergeAssetsRows`        | Merge, filter, sort       |
| `useExtractBidaskOrders`    | `extractBidaskOrders`    | Entity ID matching        |

This separation means:
- **Hooks** = pure function + `useMemo` (React integration)
- **Tests** = pure function only (no React needed)

### Test Coverage

**`useMergedAssetsRows.spec.ts`** (14 tests):
- `buildTradesMap`: keyed by entity.id, empty input, duplicate overwrite
- `mergeAssetsRows`: merge data, null fallback, sort by id, filter by symbol/title, case-insensitive, empty/no-match search

**`useExtractBidaskOrders.spec.ts`** (3 tests):
- Match by entity.id, no match returns empty, empty items array, string ID matching

### Example Test

```ts
import { mergeAssetsRows } from "./useMergedAssetsRows";

it("merges asset with trade data", () => {
  const rows = mergeAssetsRows(assets, tradesMap, "");
  expect(rows[0]).toMatchObject({ close_price: 100, trading_value: 5000 });
});

it("filters by trade_symbol", () => {
  const rows = mergeAssetsRows(assets, tradesMap, "فولاد");
  expect(rows).toHaveLength(1);
  expect(rows[0].value.trade_symbol).toBe("فولاد");
});
```
