# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks/useMergedCurrenciesRows.spec.ts >> useMergedCurrenciesRows — merged data + search + sort >> renders merged rows with asset and trade data
- Location: hooks/useMergedCurrenciesRows.spec.ts:9:7

# Error details

```
TimeoutError: page.waitForSelector: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('table tbody tr') to be visible

```

# Page snapshot

```yaml
- generic [ref=e2]: Cannot GET /
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe("useMergedCurrenciesRows — merged data + search + sort", () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto("/");
> 6  |     await page.waitForSelector("table tbody tr", { timeout: 15_000 });
     |                ^ TimeoutError: page.waitForSelector: Timeout 15000ms exceeded.
  7  |   });
  8  | 
  9  |   test("renders merged rows with asset and trade data", async ({ page }) => {
  10 |     const rows = page.locator("table tbody tr");
  11 |     await expect(rows.first()).toBeVisible();
  12 | 
  13 |     const firstRow = rows.first();
  14 |     const cells = firstRow.locator("td");
  15 |     await expect(cells).toHaveCount(4);
  16 | 
  17 |     const symbol = await cells.nth(0).textContent();
  18 |     expect(symbol).toBeTruthy();
  19 |     expect(symbol).not.toBe("-");
  20 | 
  21 |     const title = await cells.nth(1).textContent();
  22 |     expect(title).toBeTruthy();
  23 | 
  24 |     const closePrice = await cells.nth(2).textContent();
  25 |     expect(closePrice).toBeTruthy();
  26 |     expect(closePrice).not.toBe("-");
  27 | 
  28 |     const tradingValue = await cells.nth(3).textContent();
  29 |     expect(tradingValue).toBeTruthy();
  30 |     expect(tradingValue).not.toBe("-");
  31 |   });
  32 | 
  33 |   test("rows are sorted by id ascending", async ({ page }) => {
  34 |     const rows = page.locator("table tbody tr");
  35 |     const count = await rows.count();
  36 |     expect(count).toBeGreaterThan(1);
  37 | 
  38 |     const firstSymbol = await rows.nth(0).locator("td").nth(0).textContent();
  39 |     const secondSymbol = await rows.nth(1).locator("td").nth(0).textContent();
  40 |     expect(firstSymbol).toBeTruthy();
  41 |     expect(secondSymbol).toBeTruthy();
  42 |     expect(firstSymbol).not.toBe(secondSymbol);
  43 |   });
  44 | 
  45 |   test("search filters rows by trade_symbol", async ({ page }) => {
  46 |     const rows = page.locator("table tbody tr");
  47 |     const countBefore = await rows.count();
  48 | 
  49 |     const firstSymbol = await rows.nth(0).locator("td").nth(0).textContent();
  50 |     expect(firstSymbol).toBeTruthy();
  51 | 
  52 |     const searchChar = firstSymbol!.charAt(0);
  53 |     await page.goto(`/?q=${encodeURIComponent(searchChar)}`);
  54 |     await page.waitForSelector("table tbody tr", { timeout: 15_000 });
  55 | 
  56 |     const countAfter = await rows.count();
  57 |     expect(countAfter).toBeGreaterThan(0);
  58 |     expect(countAfter).toBeLessThanOrEqual(countBefore);
  59 |   });
  60 | 
  61 |   test("search filters rows by title", async ({ page }) => {
  62 |     const rows = page.locator("table tbody tr");
  63 |     const countBefore = await rows.count();
  64 | 
  65 |     const firstTitle = await rows.nth(0).locator("td").nth(1).textContent();
  66 |     expect(firstTitle).toBeTruthy();
  67 | 
  68 |     const searchChar = firstTitle!.charAt(0);
  69 |     await page.goto(`/?q=${encodeURIComponent(searchChar)}`);
  70 |     await page.waitForSelector("table tbody tr", { timeout: 15_000 });
  71 | 
  72 |     const countAfter = await rows.count();
  73 |     expect(countAfter).toBeGreaterThan(0);
  74 |     expect(countAfter).toBeLessThanOrEqual(countBefore);
  75 |   });
  76 | 
  77 |   test("empty search shows all rows", async ({ page }) => {
  78 |     const rows = page.locator("table tbody tr");
  79 | 
  80 |     await page.goto("/?q=test");
  81 |     await page.waitForSelector("table tbody tr", { timeout: 15_000 });
  82 |     const filteredCount = await rows.count();
  83 | 
  84 |     await page.goto("/");
  85 |     await page.waitForSelector("table tbody tr", { timeout: 15_000 });
  86 |     const allCount = await rows.count();
  87 | 
  88 |     expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  89 |   });
  90 | });
  91 | 
```