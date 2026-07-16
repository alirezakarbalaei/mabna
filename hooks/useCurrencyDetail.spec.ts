import { describe, it, expect } from "vitest";
import { findCurrencyById, findTradeByEntityId } from "./useCurrencyDetail";
import { makeAsset, makeTrade } from "./__testutils__/factories";

describe("findCurrencyById", () => {
  const currencies = [
    makeAsset({ id: "1", entity: { id: "A", meta: { type: "instrument" } } }),
    makeAsset({ id: "2", entity: { id: "B", meta: { type: "instrument" } } }),
    makeAsset({ id: "3", entity: { id: "C", meta: { type: "instrument" } } }),
  ];

  it("returns asset matching string id", () => {
    const result = findCurrencyById(currencies, "2");
    expect(result?.id).toBe("2");
    expect(result?.entity.id).toBe("B");
  });

  it("returns null when no match", () => {
    expect(findCurrencyById(currencies, "99")).toBeNull();
  });

  it("returns null for empty array", () => {
    expect(findCurrencyById([], "1")).toBeNull();
  });

  it("matches numeric id passed as string", () => {
    expect(findCurrencyById(currencies, "1")).not.toBeNull();
  });
});

describe("findTradeByEntityId", () => {
  const trades = [
    makeTrade({ id: "10", entity: { id: "A", meta: { type: "trade" } } }),
    makeTrade({ id: "20", entity: { id: "B", meta: { type: "trade" } } }),
  ];

  it("returns trade matching entity.id", () => {
    const result = findTradeByEntityId(trades, "B");
    expect(result?.id).toBe("20");
    expect(result?.entity.id).toBe("B");
  });

  it("returns null when no match", () => {
    expect(findTradeByEntityId(trades, "Z")).toBeNull();
  });

  it("returns null for empty array", () => {
    expect(findTradeByEntityId([], "A")).toBeNull();
  });
});
