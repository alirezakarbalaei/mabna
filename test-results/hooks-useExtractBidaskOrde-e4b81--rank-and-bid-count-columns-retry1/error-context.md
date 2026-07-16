# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks/useExtractBidaskOrders.spec.ts >> useExtractBidaskOrders — bidask extraction by asset entity.id >> bidask rows have order_rank and bid_count columns
- Location: hooks/useExtractBidaskOrders.spec.ts:28:7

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
  3  | test.describe("useExtractBidaskOrders — bidask extraction by asset entity.id", () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto("/");
> 6  |     await page.waitForSelector("table tbody tr", { timeout: 15_000 });
     |                ^ TimeoutError: page.waitForSelector: Timeout 15000ms exceeded.
  7  | 
  8  |     const firstRow = page.locator("table tbody tr").first();
  9  |     await firstRow.click();
  10 |     await page.waitForSelector("text=عرضه و تقاضا", { timeout: 15_000 });
  11 |   });
  12 | 
  13 |   test("renders the bidasks table heading", async ({ page }) => {
  14 |     const heading = page.locator("text=عرضه و تقاضا");
  15 |     await expect(heading).toBeVisible();
  16 |   });
  17 | 
  18 |   test("bidasks table contains order rows", async ({ page }) => {
  19 |     const bidasksSection = page.locator("text=عرضه و تقاضا").locator("..");
  20 |     const table = bidasksSection.locator("..").locator("table");
  21 |     await expect(table).toBeVisible();
  22 | 
  23 |     const rows = table.locator("tbody tr");
  24 |     const count = await rows.count();
  25 |     expect(count).toBeGreaterThan(0);
  26 |   });
  27 | 
  28 |   test("bidask rows have order_rank and bid_count columns", async ({ page }) => {
  29 |     const bidasksSection = page.locator("text=عرضه و تقاضا").locator("..");
  30 |     const table = bidasksSection.locator("..").locator("table");
  31 | 
  32 |     const firstRow = table.locator("tbody tr").first();
  33 |     const cells = firstRow.locator("td");
  34 |     await expect(cells).toHaveCount(2);
  35 | 
  36 |     const orderRank = await cells.nth(0).textContent();
  37 |     expect(orderRank).toBeTruthy();
  38 |     expect(Number(orderRank)).toBeGreaterThan(0);
  39 | 
  40 |     const bidCount = await cells.nth(1).textContent();
  41 |     expect(bidCount).toBeTruthy();
  42 |   });
  43 | 
  44 |   test("asset info card is visible on detail page", async ({ page }) => {
  45 |     const assetInfo = page.locator("text=اطلاعات دارایی");
  46 |     await expect(assetInfo).toBeVisible();
  47 | 
  48 |     const tradeSymbol = page.locator("text=نماد:").first();
  49 |     await expect(tradeSymbol).toBeVisible();
  50 |   });
  51 | 
  52 |   test("trade info card is visible on detail page", async ({ page }) => {
  53 |     const tradeInfo = page.locator("text=اطلاعات معاملات");
  54 |     await expect(tradeInfo).toBeVisible();
  55 |   });
  56 | });
  57 | 
```