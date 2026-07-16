# Stock Market Dashboard — Code Challenge

A Persian/RTL stock market dashboard built with Next.js 16, Redux Toolkit Query, TanStack Table/Virtual, and Tailwind CSS v4.

---

## Getting Started

### Prerequisites

- Node.js 18+
- A backend API running on port 3000

### Install & Run

```bash
npm install
```

```bash
# .env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Production server (port 3001) |
| `npm run lint` | ESLint |
| `npm test` | Run tests once |
| `npm run test:watch` | Tests in watch mode |

### Docker

```bash
docker compose up --build
```

---

## Directory Architecture

```
app/               Route pages, layouts (thin wrappers → delegate to modules/)
  currencies/      Currency routes with shared layout + navbar
  assets/svg/      Shared SVG components

modules/           Feature-specific components and logic
  currencies/      Currency list, detail, and table components

components/        Shared reusable UI
  Table/           VirtualTable (generic), CellControl
  ui/              shadcn primitives (button, breadcrumb, separator)
  PwaHead          Apple splash screen meta tags
  ChartArrowSvg    Shared SVG icon

hooks/             Business logic + pure functions (testable independently)
  __testutils__/   Shared test factories (makeAsset, makeTrade)

redux/             State management
  services/        RTK Query API slices (currencies, trades, bidasks)
  store.ts         Redux store configuration

lib/               Cross-cutting concerns (useStaticSearch — URL-based search)
utils/             Pure utilities (cn, formatCurrency)
types/             Shared type contracts (EntityRef, ItemMeta, ListResponse<T>)
providers/         React context composition (Redux provider)
```

**Key architectural decision:** Each hook file exports both the React hook AND the pure logic functions. This means `buildTradesMap`, `mergeAssetsRows`, `extractBidaskOrders`, `findCurrencyById`, `findTradeByEntityId` are all independently testable without React.

---

## Programming Principles

### Single Responsibility

Each module handles exactly one concern: `redux/services/` does API calls, `hooks/` does data transformation, `components/` does rendering, `types/` defines contracts, `utils/` holds pure functions.

### Open/Closed

`VirtualTable<T>` is open to extension via `ColumnDef<T>` config — adding new table types requires zero modification. The RTK Query `apiSlice` is designed for `injectEndpoints` — new API domains plug in without touching the base slice.

### Dependency Inversion

Components depend on abstractions (`ColumnDef<T>`, `ListResponse<T>`, RTK Query hooks) rather than concrete implementations. API services inject into a shared base slice rather than configuring their own fetch logic.

### DRY

- Shared types (`EntityRef`, `ItemMeta`, `ListResponse<T>`) across all 3 API domains
- Single `VirtualTable<T>` component reused by both currency and bidask tables
- Single `CellControl` renderer used in all tables and the detail page
- Shared test factories (`makeAsset`, `makeTrade`) across all 3 spec files

### Composition over Inheritance

Provider composition (`ProvidersConfig` → `ReduxProvider`), Suspense layering for loading states, component delegation (pages are 2-line wrappers that delegate to modules).

### Separation of Concerns

Data fetching (RTK Query) → data transformation (hooks) → presentation (components). URL state for search, RTK Query for server state, minimal local component state.

---

## Big O — Time Complexity

### Currency List Pipeline

| Step | Operation | Complexity |
| ---- | --------- | ---------- |
| Build tradesMap | Array → Map lookup | O(m) |
| Merge assets + trades | Array.map with Map.get | O(n) |
| Filter by search | Array.filter with .includes | O(n × k) |
| Sort by ID | Array.sort | O(n log n) |
| **Total** | | **O(m + n log n)** |

Without the Map optimization: **O(n × m + n log n)**

| Rows | With Map | Without Map | Speedup |
| ---- | -------- | ----------- | ------- |
| 100 | 200 ops | 10,000 ops | 50× |
| 1,000 | 2,000 ops | 1,000,000 ops | 500× |
| 5,000 | 10,000 ops | 25,000,000 ops | 2,500× |

### Virtual Table Rendering

| Without Virtualization | With Virtualization |
| ---------------------- | ------------------- |
| O(n) DOM nodes | O(v) DOM nodes (v = visible + overscan) |
| 10,000 rows → 10,000 nodes | 10,000 rows → ~20 nodes |

---

## Key Challenges Solved

### 1. URL-Based Search with Context Preservation

Search state lives in URL params (`?q=...`) for shareability and browser back/forward support. When searching from a detail page, the asset ID is saved as `prev_asset` so clearing the search returns the user to the original detail page — not a blank list.

Three-way routing: list page updates in-place, detail page navigates to list, home page updates in-place.

### 2. Merging Disjoint Data Sources

Currencies and trades share `entity.id` but have no direct foreign key. Building a `Map<string, TradeEntry>` from trades gives O(1) lookups during merge, reducing complexity from O(n × m) to O(n).

### 3. RTL + Bidirectional Text

The entire UI is Persian/Farsi (`lang="fa"`, `dir="rtl"`). Mixed-content strings (numbers + Latin letters) require forced `dir="ltr"` on value cells to prevent browser bidi algorithm reordering. The `!important` modifier is needed for column alignment because Tailwind v4's utility ordering conflicts.

### 4. Virtualized Table with Generic Types

`VirtualTable<T>` works with any row type via `ColumnDef<T, unknown>[]`. Spacer rows maintain scroll height, sticky headers stay visible, and per-column alignment is supported via `columnDef.meta`.

### 5. Debounced Non-Blocking Search

Search input uses `useDebouncedCallback` (300ms) combined with `useTransition` for non-blocking URL updates. The input stays responsive while the URL and data update in the background.

---

## Testing

| Hook | Pure Functions | Tests |
| ---- | -------------- | ----- |
| `useMergedCurrenciesRows` | `buildTradesMap`, `mergeAssetsRows` | 11 |
| `useExtractBidaskOrders` | `extractBidaskOrders` | 6 |
| `useCurrencyDetail` | `findCurrencyById`, `findTradeByEntityId` | 7 |

**Total: 24 tests** — all testing pure functions without React rendering.

---

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js 16.2.10 |
| UI | React 19.2.4, shadcn (base-nova) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 |
| State | Redux Toolkit + RTK Query |
| Table | @tanstack/react-table + @tanstack/react-virtual |
| Testing | Vitest 4 + jsdom |
| Font | IRANYekanX (local woff2, RTL) |
