# Stock Market Dashboard — Code Challenge

A Persian/RTL stock market dashboard built with Next.js, Redux Toolkit Query, TanStack Table/Virtual, and Tailwind CSS v4. Features an currencies list with search, an asset detail page with trade data, and a bidasks (order book) table.

---

## Tech Stack

| Layer | Technology | Version |
| ----- | ---------- | ------- |
| Framework | Next.js | 16.2.10 |
| UI Library | React | 19.2.4 |
| Language | TypeScript | ^5 (strict mode) |
| Styling | Tailwind CSS v4 | ^4 (CSS-first config) |
| UI Components | shadcn (base-nova) | v4 with `@base-ui/react` |
| State Management | Redux Toolkit + RTK Query | ^2.12.0 |
| Table | `@tanstack/react-table` | ^8.21.3 |
| Virtualization | `@tanstack/react-virtual` | ^3.14.6 |
| Icons | lucide-react | ^1.24.0 |
| Testing | Vitest + jsdom | ^4.1.10 |
| Linting | ESLint 9 (flat config) | ^9 |
| Font | IRANYekanX (local woff2) | Persian/Farsi |
| Direction | RTL | Persian UI (`lang="fa"`, `dir="rtl"`) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Install

```bash
npm install
```

### Environment Variables

```bash
# .env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Development

```bash
npm run dev       # start dev server
npm run build     # production build
npm start         # start production server
npm run lint      # run ESLint
```

### Testing

```bash
npm test            # run once
npm run test:watch  # watch mode
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx                  # root layout (RTL, font, providers, navbar)
│   ├── page.tsx                    # home page → <AssetsTable />
│   ├── not-found.tsx               # custom 404 page (finance-themed)
│   ├── globals.css                 # Tailwind v4 config (CSS-first, oklch colors)
│   └── currencies/[id]/page.tsx        # asset detail page
│
├── components/
│   ├── currencies-table.tsx            # main currencies list (merged data + virtual table)
│   ├── bidasks-table.tsx           # order book table on detail page
│   ├── cell-control.tsx            # universal cell renderer (locale, fallback)
│   ├── detail-row.tsx              # label-value row for detail page
│   ├── navbar.tsx                  # sticky navbar with debounced search
│   ├── users-table.tsx             # standalone users table (demo/reference)
│   ├── virtual-table.tsx           # reusable virtualized table (generic <T>)
│   └── ui/                         # shadcn components (breadcrumb, button, separator, table)
│
├── hooks/
│   ├── __testutils__/factories.ts  # shared test factories (makeAsset, makeTrade)
│   ├── useMergedCurrenciesRows.ts      # merge currencies + trades, filter, sort
│   ├── useMergedCurrenciesRows.spec.ts
│   ├── useExtractBidaskOrders.ts   # extract bidask orders by entity ID
│   ├── useExtractBidaskOrders.spec.ts
│   ├── useCurrencyDetail.ts           # find asset + trade by ID
│   ├── useCurrencyDetail.spec.ts
│   └── useDebouncer.ts             # debounce utilities
│
├── lib/
│   └── staticSearch.ts             # URL-based debounced search hook
│
├── utils/
│   ├── cn.ts                       # cn() — Tailwind class merging
│   ├── currenciesModifiers.ts      # formatCurrency()
│   └── defensiveMethods.ts         # isArray, isNonEmptyArray
│
├── providers/
│   ├── ProvidersConfig.tsx         # provider composition wrapper
│   └── ReduxProvider.tsx           # Redux <Provider> wrapper
│
├── redux/
│   ├── store.ts                    # configureStore (apiSlice reducer + middleware)
│   ├── hooks.ts                    # typed useAppDispatch, useAppSelector
│   └── services/
│       ├── apiSlice.ts             # base RTK Query API slice (base URL, auth, tags)
│       ├── index.ts                # barrel exports
│       ├── globalApiTypes.ts       # IApiResponseShape<T>, IPAGINATION
│       ├── currencies/                 # GET /currencies, GET /currencies/:id
│       ├── trades/                 # GET /trades
│       └── bidasks/                # GET /bidasks
│
├── types/
│   └── index.ts                    # shared types (EntityRef, ItemMeta, ListResponse<T>, etc.)
│
├── vitest.config.ts                # Vitest config (@/ alias, *.spec.ts)
├── tsconfig.json                   # TypeScript config (strict, @/* paths)
├── next.config.ts                  # Next.js config (default)
├── postcss.config.mjs              # PostCSS config (@tailwindcss/postcss)
├── Dockerfile                      # Multi-stage production build
└── docker-compose.yml              # Container orchestration (port 3001)
```

---

## Architecture & Design Patterns

### Separation of Concerns (SOC)

Each layer handles exactly one responsibility:

| Layer | Responsibility |
| ----- | -------------- |
| `redux/services/` | API calls + type definitions |
| `hooks/` | Data transformation + business logic |
| `components/` | Presentation + rendering |
| `types/` | Shared type contracts |
| `lib/` | Cross-cutting utilities |
| `utils/` | Pure utility functions (currency formatting, type guards) |

**Pure functions are separated from React hooks.** Data-oriented hook files export both the React hook AND the pure logic functions. This is the core architectural decision of this project:

```ts
// hooks/useMergedCurrenciesRows.ts
export function buildTradesMap(trades) { ... }     // pure — no React
export function mergeAssetsRows(currencies, map, q) { ... }  // pure — no React
export function useMergedCurrenciesRows(...) { ... }   // React hook — uses useMemo
```

Benefits:
- Pure functions are independently testable (no React rendering needed)
- Logic is reusable outside of React components
- Clear boundary between side effects (hooks) and pure computation

### DRY (Don't Repeat Yourself)

| Pattern | Implementation |
| ------- | -------------- |
| **Shared types** | `EntityRef`, `ItemMeta`, `ListResponse<T>`, `RawApiResponse<T>` in `types/index.ts` — used by all 3 API domains |
| **Base API slice** | `apiSlice.ts` — single source for base URL, auth handling, cache tags — all 3 API slices inject into it |
| **Generic VirtualTable** | Single `<VirtualTable<T>>` component reused by both `AssetsTable` and `BidasksTable` |
| **CellControl** | Universal cell renderer used in both tables and the detail page |
| **Test factories** | `makeAsset()` and `makeTrade()` shared across all 3 spec files |
| **Provider composition** | `ProvidersConfig` — single place to add/remove providers |

### Orthogonality

Modules are independent and changes in one don't ripple to others:

| Module | Independence |
| ------ | ------------ |
| `assetsApi` / `tradesApi` / `bidasksApi` | Each injects endpoints into the shared `apiSlice` without knowing about each other |
| `useMergedCurrenciesRows` / `useExtractBidaskOrders` / `useCurrencyDetail` | Each handles a single data concern, can be mocked independently in tests |
| `VirtualTable` | Knows nothing about the data it renders — driven entirely by `ColumnDef<T>` |
| `useStaticSearch` | Decoupled from any specific page — works anywhere via URL params |

---

## API Endpoints

| Endpoint | Method | Response Type | Used By |
| -------- | ------ | ------------- | ------- |
| `GET /currencies` | GET | `RawApiResponse<AssetItem>` → `AssetListResponse` | AssetsTable, AssetDetailPage |
| `GET /currencies/:id` | GET | `AssetItem` | Available but client-side filter used instead |
| `GET /trades` | GET | `RawApiResponse<TradeItem>` → `TradeListResponse` | AssetsTable, AssetDetailPage |
| `GET /bidasks` | GET | `RawApiResponse<BidAskItem>` → `BidAskListResponse` | BidasksTable |

All API calls go through `redux/services/apiSlice.ts`, which:
- Sets base URL from `NEXT_PUBLIC_API_URL`
- Handles 401/603 auth errors (redirects to `/auth/phone_number`)
- Uses cache tags for invalidation (`ASSETS_LIST`, `TRADES_LIST`, `BIDASKS_LIST`)
- Keeps unused data for 150 seconds

---

## Routes

| Route | Component | Type | Description |
| ----- | --------- | ---- | ----------- |
| `/` | `app/page.tsx` | Server | Renders `<AssetsTable />` |
| `/currencies/[id]` | `app/currencies/[id]/page.tsx` | Client | Asset detail page with trade data + bidasks |
| `*` | `app/not-found.tsx` | Client | Finance-themed 404 page |

The root layout (`app/layout.tsx`) renders:
- `<ProvidersConfig>` — wraps Redux provider
- `<Navbar>` — sticky search bar (in `<Suspense>`)
- `{children}` — page content

---

## Search — How It Works

The search system uses **URL-based debounced search** via the `useStaticSearch` hook (`lib/staticSearch.ts`):

```ts
const { query, setSearch, isPending } = useStaticSearch();
```

### Flow

```
User types → setSearch(value)
       │
       ▼
useDebouncedCallback (300ms)
       │
       ▼
applySearch → updates URL params
       │
       ├─ Home (/): router.replace('/?q=...')     ← no history entry
       └─ Detail (/currencies/[id]): router.push('/?q=...')  ← navigates to list
       │
       ▼
AssetsTable reads searchParams.get("q")
       │
       ▼
mergeAssetsRows filters rows by trade_symbol or title
```

### Detail page → list navigation

When the user types while on `/currencies/[id]`, `useStaticSearch` detects this and uses `router.push` (not `replace`) to navigate back to the list with the search query. The current asset ID is saved as a `prev_asset` URL param:

```ts
const isDetailPage = pathname.startsWith("/currencies/");
if (value) {
  params.set("q", value);
  if (isDetailPage) {
    const id = pathname.split("/").pop();
    if (id) params.set("prev_asset", id);
  }
  router.push(`/?${params.toString()}`);
}
```

### Returning to detail page from search

When the user **clears** the search on the list page and a `prev_asset` param exists, they are automatically navigated back to that asset's detail page:

```ts
if (!value) {
  params.delete("q");
  const prevAsset = params.get("prev_asset");
  if (prevAsset) {
    params.delete("prev_asset");
    router.push(`/currencies/${prevAsset}`);
    return;
  }
}
```

### Debouncing Strategy

Two debounce utilities in `hooks/useDebouncer.ts`:

```ts
useDebounce<T>(value, delay)        // debounces a value (returns delayed state)
useDebouncedCallback<T>(cb, delay)  // debounces a function call (ref-based timer)
```

Combined with `useTransition` for non-blocking UI updates — the search input stays responsive while URL params update in the background.

---

## Custom Hooks

All data logic is extracted into custom hooks in `hooks/`:

```
hooks/
├── __testutils__/
│   └── factories.ts                 # makeAsset(), makeTrade() — shared test fixtures
├── useMergedCurrenciesRows.ts           # merge currencies + trades, filter, sort
├── useExtractBidaskOrders.ts        # extract bidask orders by entity ID
├── useCurrencyDetail.ts                # find asset + trade by ID
├── useDebouncer.ts                  # useDebounce, useDebouncedCallback
├── useMergedCurrenciesRows.spec.ts      # 10 tests
├── useExtractBidaskOrders.spec.ts   # 6 tests
└── useCurrencyDetail.spec.ts           # 7 tests
```

### `useMergedCurrenciesRows`

```ts
function useMergedCurrenciesRows(
  assetsData: AssetListResponse | undefined,
  tradesData: TradeListResponse | undefined,
  search: string
): AssetRow[]
```

Builds a `tradesMap` (O(1) lookup), merges each asset with its trade data, filters by search query, and sorts by ID.

**Pure function exports:** `buildTradesMap`, `mergeAssetsRows`

### `useExtractBidaskOrders`

```ts
function useExtractBidaskOrders(
  bidasksData: BidAskListResponse | undefined,
  assetId: string
): BidAskOrder[]
```

Finds the bidask item matching `assetId` by `entity.id` and returns its `orders` array.

**Pure function export:** `extractBidaskOrders`

### `useCurrencyDetail`

```ts
function useCurrencyDetail(id: string): {
  asset: AssetItem | null;
  trade: TradeItem["value"] | null;
  isLoading: boolean;
  isError: boolean;
}
```

Finds a single asset by top-level `item.id`, then finds its matching trade by `entity.id`. Returns both plus loading/error states from RTK Query.

**Pure function exports:** `findAssetById`, `findTradeByEntityId`

### `useDebouncer`

```ts
function useDebounce<T>(value: T, delay: number): T
function useDebouncedCallback<T extends (...args: never[]) => void>(
  callback: T, delay: number
): T
```

Generic debounce utilities used by `useStaticSearch`.

### Why Extract Hooks?

| Before | After |
| ------ | ----- |
| Data logic mixed into components | Components only render |
| Logic duplicated across files | Single source of truth |
| Hard to test in isolation | Hooks are independently testable |
| 80+ line components | ~50 line components |

---

## Data Flow — currencies List

```
GET /currencies          GET /trades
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

### The `tradesMap` — Building a Lookup Table

`assetsData.items` and `tradesData.items` share a common key — `entity.id` — but there's no direct reference. Converting the trades array into a **`Map<string, {...}>`** gives O(1) lookups:

```ts
// hooks/useMergedCurrenciesRows.ts
export function buildTradesMap(trades: TradeItem[]): Map<string, TradeEntry> {
  const map = new Map<string, TradeEntry>();
  for (const trade of trades) {
    map.set(trade.entity.id, {
      close_price: trade.value.close_price,
      trading_value: trade.value.value,
    });
  }
  return map;
}
```

### The `rows` — Merging, Filtering & Sorting

```ts
export function mergeAssetsRows(
  currencies: AssetItem[],
  tradesMap: Map<string, TradeEntry>,
  search: string
): AssetRow[] {
  const query = search.trim().toLowerCase();
  return currencies
    .map((asset) => {          // Step A: Merge
      const trade = tradesMap.get(asset.entity.id);
      return { ...asset, close_price: trade?.close_price ?? null, trading_value: trade?.trading_value ?? null };
    })
    .filter((row) => {         // Step B: Search
      if (!query) return true;
      return (
        (row.value.trade_symbol ?? "").toLowerCase().includes(query) ||
        (row.value.title ?? "").toLowerCase().includes(query)
      );
    })
    .sort((a, b) => Number(a.id) - Number(b.id));  // Step C: Sort
}
```

### `useMemo` — Performance Guarantees

Both `tradesMap` and `rows` are wrapped in `useMemo`:

| Memo | Recalculates When |
| ---- | ----------------- |
| `tradesMap` | `tradesData` changes |
| `rows` | `assetsData`, `tradesMap`, or `search` changes |

Without `useMemo`, **every re-render** (typing in search, parent re-render) would rebuild the entire Map and re-merge every asset.

---

## Big O Notation — Time Complexity

### Common Complexities

| Big O | Name | Growth | Example |
| ----- | ---- | ------ | ------- |
| `O(1)` | Constant | Flat | `Map.get()`, `arr[5]` |
| `O(log n)` | Logarithmic | Very slow | Binary search |
| `O(n)` | Linear | Proportional | `Array.find()`, single loop |
| `O(n log n)` | Linearithmic | Moderate | Merge sort, quicksort |
| `O(n²)` | Quadratic | Explosive | Nested loops |

### Applied to This Project

```
tradesMap:  O(m)           ← build lookup table
merge:      O(n)           ← merge currencies + trades
filter:     O(n)           ← search
sort:       O(n log n)     ← sort by id
                       ─────────────
Total:      O(m + n log n)
```

Without the Map optimization: **O(n × m + n log n)**

| Rows | O(n + m) with Map | O(n × m) without Map | Speedup |
| ---- | ----------------- | -------------------- | ------- |
| 100 | 200 ops | 10,000 ops | 50× |
| 500 | 1,000 ops | 250,000 ops | 250× |
| 1,000 | 2,000 ops | 1,000,000 ops | 500× |
| 5,000 | 10,000 ops | 25,000,000 ops | 2,500× |

### Search Complexity

```
mergeAssetsRows with search query:
  map:    O(n)     ← merge
  filter: O(n × k) ← k = average title/symbol length for .includes()
  sort:   O(n log n)
                ──────────
  Total:  O(n × k + n log n)
```

### Virtual Table — Rendering Cost

```
Without virtualization:  O(n) DOM nodes    ← all rows rendered
With virtualization:     O(v) DOM nodes    ← v = visible rows + overscan
For 10,000 rows:         ~20 DOM nodes     ← only visible rows exist
```

---

## Performance Optimizations

### 1. Virtual Scrolling

The `VirtualTable` component uses `@tanstack/react-virtual` for windowed rendering:

```
Without virtualization:        With virtualization:
┌──────────────────┐          ┌──────────────────┐
│ Row 1            │          │ Row 1            │ ← visible
│ Row 2            │          │ Row 2            │ ← visible
│ Row 3            │          │ Row 3            │ ← visible
│ ...              │          │ (spacer)         │ ← empty padding
│ Row 10,000       │          │ ...              │
│ (all in DOM)     │          │ (spacer)         │
└──────────────────┘          └──────────────────┘
  10,000 DOM nodes              ~20 DOM nodes
```

Spacer `<tr>` elements at top/bottom maintain correct scroll height. Only visible rows (+ overscan buffer) are rendered.

### 2. `useMemo` for Expensive Computations

| What | Why |
| ---- | --- |
| `tradesMap` | Avoids rebuilding the Map on every render |
| `rows` | Avoids re-merging, re-filtering, re-sorting on every render |

### 3. Debounced Search (300ms)

User input doesn't trigger URL updates or data filtering on every keystroke:

```
Keystroke: f → fo → foo → food → foods
                          ↑ 300ms delay → URL updates once
```

Combined with `useTransition` for non-blocking UI — the search input stays responsive while the URL and data update in the background.

### 4. CSS Gradient Borders (Instead of `border-b`)

Row separators use a CSS gradient background instead of `border-b`:

```css
background-image: linear-gradient(to left, transparent 2%, var(--color-border) 2%, var(--color-border) 98%, transparent 98%)
```

This gives a 96%-wide border without the layout overhead of full-width borders, and avoids `border-collapse` performance issues in tables.

### 5. `keepUnusedDataFor: 150`

RTK Query caches unused data for 150 seconds — navigating between list and detail doesn't trigger unnecessary refetches.

---

## UI/UX Challenges

### RTL (Right-to-Left) Layout

The entire UI is built for Persian/Farsi:

- **HTML attributes:** `lang="fa"`, `dir="rtl"` set in `app/layout.tsx`
- **Font:** IRANYekanX loaded from local woff2 files (8 weights, 200-900)
- **Persian number formatting:** `<CellControl locale="fa-IR" />` for numeric columns
- **All labels and headers** are in Persian/Farsi
- **Breadcrumb separator:** Uses `ChevronRightIcon` (RTL-appropriate)

### Currency Formatting

The `formatCurrency` utility (`utils/currenciesModifiers.ts`) handles large numbers with fractional notation:

| Input | Output | Unit |
| ----- | ------ | ---- |
| `207231970000` | `207/231 B` | Billions |
| `123456789` | `123/456 M` | Millions |
| `5432100` | `5/432 M` | Millions |
| `970` | `970` | Raw |
| `-123456789` | `-123/456 M` | Negative |

Values are rendered with `dir="ltr"` in `DetailRow` to prevent RTL text reordering of mixed number/letter content.

### Bidirectional Text Handling

In RTL layouts, the browser's bidirectional algorithm can reorder mixed-content strings (numbers + Latin letters). The `DetailRow` component forces LTR rendering on the value side:

```tsx
<span className="text-left font-medium truncate" dir="ltr">{value}</span>
```

### Virtual Table Header Alignment

The `VirtualTable` supports per-column alignment via `columnDef.meta`:

```ts
columnHelper.accessor("bid_count", {
  header: "دستور",
  meta: { headerClassName: "!text-left", cellClassName: "text-left" },
})
```

The `!` (important modifier) is needed because the base `text-right` class overrides `text-left` in Tailwind v4's utility ordering.

### 404 Page

Custom finance-themed 404 page with:
- Declining stock chart SVG with red gradient fill
- Large "404" number with `TrendingDown` icon overlay
- Persian text with finance-flavored messaging
- Navigation buttons (back + home)
- "Market is closed" footer easter egg

---

## Data Merging — ID Matching Pattern

The project uses two different ID fields depending on context:

| Data | Match On | Comparison |
| ---- | -------- | ---------- |
| Asset | `item.id` (top-level) | `String(item.id) === id` (URL param) |
| Trade | `entity.id` | `String(entity.id) === String(asset.entity.id)` |
| BidAsk | `entity.id` | `String(entity.id) === assetId` (prop) |

**Key insight:** currencies use `id` to find themselves, but trades and bidasks use `entity.id` to find their parent asset. This is consistent across both the list table and the detail page.

```
Asset:  { id: "1", entity: { id: "A", ... }, ... }
Trade:  { entity: { id: "A", ... }, value: { close_price: 100 } }
                      ↑ matches asset.entity.id
```

---

## Shared Types (`types/`)

The `types/index.ts` file contains all shared foundational types to avoid repetition across the codebase:

```ts
export type EntityRef = {
  id: string;
  meta: { type: string };
};

export type ItemMeta = {
  version: number;
  state: string;
  insert_date_time: string;
  update_date_time: string;
  type: string;
};

export type ListResponse<T> = { items: T[] };
export type RawApiResponse<T> = { data: T[] };
export type PaginationParams = { page: number; per_page: number };
export type ObjectInputData = { id: string; title: string };
```

### How types flow

```
RawApiResponse<T>  ──transformResponse──>  ListResponse<T>
   { data: T[] }                              { items: T[] }

AssetItem  = { entity: EntityRef, meta: ItemMeta, value: {...}, ... }
TradeItem  = { entity: EntityRef, meta: ItemMeta, value: {...}, ... }
BidAskItem = { entity: EntityRef, meta: ItemMeta, value: {...}, ... }

AssetListResponse  = ListResponse<AssetItem>
TradeListResponse  = ListResponse<TradeItem>
BidAskListResponse = ListResponse<BidAskItem>
```

---

## Detail Page — Asset by ID

**Route:** `/currencies/[id]` — file at `app/currencies/[id]/page.tsx`

Uses the `useCurrencyDetail` hook which encapsulates all the data lookup logic:

```ts
const { asset, trade, isLoading, isError } = useCurrencyDetail(id);
```

### Rendering

- **Asset info grid:** trade_symbol, title, english_trade_symbol, english_title
- **Trade info panel:** close_price, high_price (green if ≥ 0), low_price, open_price, real_close_price, volume (formatted), value (formatted)
- **Bidasks table:** `<BidasksTable assetId={String(asset.entity.id)} />`

### Volume & Value Formatting

Volume and value use `formatCurrency` (from `utils/currenciesModifiers.ts`) instead of `toLocaleString()`:

```tsx
import { formatCurrency } from "@/utils/currenciesModifiers";

<DetailRow label="حجم:"   value={formatCurrency(trade.volume)} />
<DetailRow label="ارزش:"  value={formatCurrency(trade.value)} />
```

---

## Bidasks Table — Order Book

**File:** `components/bidasks-table.tsx`

All data logic is delegated to `useExtractBidaskOrders`:

```ts
const orders = useExtractBidaskOrders(bidasksData, assetId);
```

### Displayed Columns

| Column | Header | Alignment | Color |
| ------ | ------ | --------- | ----- |
| `ask_count` | دستور | Right | Green |
| `ask_volume` | تعداد | Right | Green |
| `ask_price` | خرید | Right | Green |
| `bid_price` | فروش | Right | Red |
| `bid_volume` | تعداد | Right | Red |
| `bid_count` | دستور | **Left** | Red |

The last column (`bid_count`) uses `meta.headerClassName: "!text-left"` for LTR alignment.

---

## Virtual Table

The `VirtualTable` component (`components/virtual-table.tsx`) is a reusable, generic virtualized table:

```tsx
<VirtualTable
  data={rows}
  columns={columns}
  rowHeight={40}                   // enforced via style={{ height }}
  height="calc(100vh - 280px)"
  overscan={5}
  emptyText="داده‌ای یافت نشد."
  headerGap="12px"                 // optional gap between header and body
  onRowClick={(row) => router.push(`/currencies/${row.id}`)}
/>
```

### Features

- **Generic `<T>`** — works with any data type via `ColumnDef<T, unknown>[]`
- **Windowed rendering** — only visible rows + overscan buffer in DOM
- **Sticky header** — `position: sticky` with `z-10`
- **Configurable row height** — enforced via inline `style={{ height }}` on `<tr>`
- **Per-column alignment** — via `columnDef.meta.headerClassName` / `cellClassName`
- **Partial-width borders** — CSS gradient background on `<tr>` (96% width)
- **Spacer rows** — top/bottom `<tr>` elements maintain scroll height
- **Empty state** — customizable `emptyText`

---

## Column Definitions

### currencies Table (4 columns)

```ts
columnHelper.accessor((row) => row.value.trade_symbol, { ... })  // blue text
columnHelper.accessor((row) => row.value.title, { ... })
columnHelper.accessor("close_price", { ... })                    // locale-formatted
columnHelper.accessor("trading_value", { ... })                  // locale-formatted
```

The first two use inline accessors to reach into `row.value.*`. The last two use string accessors that match the merged `rows` shape directly. Numeric columns pass `locale="fa-IR"` for Persian formatting.

### Bidasks Table (6 columns)

```ts
columnHelper.accessor("ask_count",   { header: "دستور" })  // green
columnHelper.accessor("ask_volume",  { header: "تعداد" })  // green
columnHelper.accessor("ask_price",   { header: "خرید" })   // green
columnHelper.accessor("bid_price",   { header: "فروش" })   // red
columnHelper.accessor("bid_volume",  { header: "تعداد" })  // red
columnHelper.accessor("bid_count",   { header: "دستور", meta: { headerClassName: "!text-left" } })  // red, LTR
```

---

## Testing with Vitest

### Running Tests

```bash
npm test            # run once
npm run test:watch  # watch mode
```

### Testing Strategy

Each hook exports a **pure function** alongside the React hook. The pure function contains the actual logic and is independently testable without React:

| Hook | Pure Function Exported | Tests |
| ---- | ---------------------- | ----- |
| `useMergedCurrenciesRows` | `buildTradesMap`, `mergeAssetsRows` | 11 |
| `useExtractBidaskOrders` | `extractBidaskOrders` | 6 |
| `useCurrencyDetail` | `findAssetById`, `findTradeByEntityId` | 7 |

**Total: 24 tests across 3 spec files.**

### Why Pure Functions?

```
┌─────────────────────────────────────────────┐
│  Component (React)                          │
│  ┌─────────────────────────────────────┐    │
│  │  Hook (useMemo, useRef, etc.)       │    │
│  │  ┌─────────────────────────────┐    │    │
│  │  │  Pure Function (logic)      │ ←──┼────┤── independently testable
│  │  └─────────────────────────────┘    │    │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
```

Pure functions have no dependencies on React, DOM, or network — they're just input → output. This makes them:
- Fast to test (no rendering, no mocking)
- Easy to reason about (no side effects)
- Reusable outside of React

### Shared Test Factories

Test fixtures are shared via `hooks/__testutils__/factories.ts`:

```ts
import { makeAsset, makeTrade } from "./__testutils__/factories";

const currencies = [
  makeAsset({ id: "1", entity: { id: "A", meta: { type: "instrument" } } }),
  makeAsset({ id: "2", entity: { id: "B", meta: { type: "instrument" } } }),
];

const trades = [
  makeTrade({ entity: { id: "A", meta: { type: "trade" } }, value: { close_price: 100 } as TradeItem["value"] }),
];
```

Factory functions accept `Partial<T>` overrides and merge them with sensible defaults.

### Vitest Config

```ts
// vitest.config.ts
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname) },  // mirrors tsconfig @/* paths
  },
  test: {
    globals: true,       // describe/it/expect available without imports
    include: ["**/*.spec.ts"],
  },
});
```

### Example Tests

```ts
it("merges asset with trade data", () => {
  const rows = mergeAssetsRows(currencies, tradesMap, "");
  expect(rows[0]).toMatchObject({ close_price: 100, trading_value: 5000 });
});

it("filters by trade_symbol", () => {
  const rows = mergeAssetsRows(currencies, tradesMap, "فولاد");
  expect(rows).toHaveLength(1);
});

it("returns null when no match", () => {
  expect(findAssetById(currencies, "99")).toBeNull();
});
```

---

## RTL / Persian UI

- **HTML attributes:** `lang="fa"`, `dir="rtl"` set in `app/layout.tsx`
- **Font:** IRANYekanX loaded from local woff2 files with CSS variable `--font-iranyekanX`
- **Persian number formatting:** `<CellControl locale="fa-IR" />` for numeric columns
- **All labels and headers** are in Persian/Farsi
- **Search input placeholder:** "جستجو نام نماد، نام شرکت" (Search symbol name, company name)
- **Currency values:** Rendered with `dir="ltr"` to prevent RTL text reordering
