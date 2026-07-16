import { describe, it, expect } from "vitest";
import { buildTradesMap, mergeAssetsRows } from "./useMergedCurrenciesRows";
import { makeAsset, makeTrade } from "./__testutils__/factories";
import type { CurrencyItem } from "@/redux/services/currencies/resTypes";
import type { TradeItem } from "@/redux/services/trades/resTypes";

describe("buildTradesMap", () => {
  it("creates a Map keyed by entity.id", () => {
    const trades = [
      makeTrade({ entity: { id: "A", meta: { type: "trade" } }, value: { close_price: 100, value: 5000 } as TradeItem["value"] }),
      makeTrade({ id: "20", entity: { id: "B", meta: { type: "trade" } }, value: { close_price: 200, value: 8000 } as TradeItem["value"] }),
    ];

    const map = buildTradesMap(trades);

    expect(map.size).toBe(2);
    expect(map.get("A")).toEqual({ close_price: 100, trading_value: 5000 });
    expect(map.get("B")).toEqual({ close_price: 200, trading_value: 8000 });
  });

  it("returns empty Map for empty array", () => {
    const map = buildTradesMap([]);
    expect(map.size).toBe(0);
  });

  it("overwrites duplicate entity.id entries", () => {
    const trades = [
      makeTrade({ entity: { id: "A", meta: { type: "trade" } }, value: { close_price: 100, value: 5000 } as TradeItem["value"] }),
      makeTrade({ id: "2", entity: { id: "A", meta: { type: "trade" } }, value: { close_price: 999, value: 9999 } as TradeItem["value"] }),
    ];

    const map = buildTradesMap(trades);
    expect(map.get("A")).toEqual({ close_price: 999, trading_value: 9999 });
  });
});

describe("mergeAssetsRows", () => {
  const currencies = [
    makeAsset({ id: "1", entity: { id: "A", meta: { type: "instrument" } }, value: { title: "فولاد مبارکه", trade_symbol: "فولاد" } as CurrencyItem["value"] }),
    makeAsset({ id: "2", entity: { id: "B", meta: { type: "instrument" } }, value: { title: "سهامی", trade_symbol: "سهام" } as CurrencyItem["value"] }),
    makeAsset({ id: "3", entity: { id: "C", meta: { type: "instrument" } }, value: { title: "خودرو", trade_symbol: "خودرو" } as CurrencyItem["value"] }),
  ];

  const tradesMap = new Map([
    ["A", { close_price: 100, trading_value: 5000 }],
    ["B", { close_price: 200, trading_value: 8000 }],
  ]);

  it("merges asset with trade data", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "");

    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({ close_price: 100, trading_value: 5000 });
    expect(rows[1]).toMatchObject({ close_price: 200, trading_value: 8000 });
  });

  it("sets null when no trade found", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "");
    const rowC = rows.find((r) => r.entity.id === "C");

    expect(rowC?.close_price).toBeNull();
    expect(rowC?.trading_value).toBeNull();
  });

  it("sorts by id ascending", () => {
    const unsorted = [
      makeAsset({ id: "3", entity: { id: "C", meta: { type: "instrument" } }, value: { title: "خودرو", trade_symbol: "خودرو" } as CurrencyItem["value"] }),
      makeAsset({ id: "1", entity: { id: "A", meta: { type: "instrument" } }, value: { title: "فولاد", trade_symbol: "فولاد" } as CurrencyItem["value"] }),
    ];

    const rows = mergeAssetsRows(unsorted, tradesMap, "");
    expect(rows[0].id).toBe("1");
    expect(rows[1].id).toBe("3");
  });

  it("filters by trade_symbol", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "فولاد");
    expect(rows).toHaveLength(1);
    expect(rows[0].value.trade_symbol).toBe("فولاد");
  });

  it("filters by title", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "سهامی");
    expect(rows).toHaveLength(1);
    expect(rows[0].value.title).toBe("سهامی");
  });

  it("filter is case-insensitive", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "فولاد");
    expect(rows).toHaveLength(1);
  });

  it("empty search returns all rows", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "");
    expect(rows).toHaveLength(3);
  });

  it("search with no matches returns empty", () => {
    const rows = mergeAssetsRows(currencies, tradesMap, "xyz");
    expect(rows).toHaveLength(0);
  });
});
