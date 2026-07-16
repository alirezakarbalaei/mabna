import { describe, it, expect } from "vitest";
import { findAssetById, findTradeByEntityId } from "./useAssetDetail";
import { makeAsset, makeTrade } from "./__testutils__/factories";

describe("findAssetById", () => {
  const assets = [
    makeAsset({ id: "1", entity: { id: "A", meta: { type: "instrument" } } }),
    makeAsset({ id: "2", entity: { id: "B", meta: { type: "instrument" } } }),
    makeAsset({ id: "3", entity: { id: "C", meta: { type: "instrument" } } }),
  ];

  it("returns asset matching string id", () => {
    const result = findAssetById(assets, "2");
    expect(result?.id).toBe("2");
    expect(result?.entity.id).toBe("B");
  });

  it("returns null when no match", () => {
    expect(findAssetById(assets, "99")).toBeNull();
  });

  it("returns null for empty array", () => {
    expect(findAssetById([], "1")).toBeNull();
  });

  it("matches numeric id passed as string", () => {
    expect(findAssetById(assets, "1")).not.toBeNull();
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
