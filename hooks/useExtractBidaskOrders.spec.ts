import { describe, it, expect } from "vitest";
import { extractBidaskOrders } from "./useExtractBidaskOrders";
import type { BidAskItem } from "@/redux/services/bidasks/resTypes";

function makeBidaskItem(overrides: Partial<BidAskItem> = {}): BidAskItem {
  return {
    id: "1",
    entity: { id: "A", meta: { type: "bidask" } },
    type: "bidask",
    value: {
      start_date_time: "2025-01-01",
      end_date_time: "2025-01-01",
      instrument: { id: "A", meta: { type: "instrument" } },
      orders: [
        { order_rank: 1, bid_count: 50, bid_volume: 1000, bid_price: 95 },
        { order_rank: 2, bid_count: 30, bid_volume: 500, bid_price: 90 },
      ],
      ...overrides.value,
    },
    meta: {
      version: 1,
      state: "active",
      insert_date_time: "2025-01-01",
      update_date_time: "2025-01-01",
      type: "bidask",
      ...overrides.meta,
    },
    ...overrides,
  } as BidAskItem;
}

describe("extractBidaskOrders", () => {
  const items = [
    makeBidaskItem({ entity: { id: "A", meta: { type: "bidask" } } }),
    makeBidaskItem({
      id: "2",
      entity: { id: "B", meta: { type: "bidask" } },
      value: {
        orders: [{ order_rank: 1, bid_count: 10, bid_volume: 200, bid_price: 50 }],
      } as unknown as BidAskItem["value"],
    }),
  ];

  it("returns orders for matching entity.id", () => {
    const orders = extractBidaskOrders(items, "A");

    expect(orders).toHaveLength(2);
    expect(orders[0].order_rank).toBe(1);
    expect(orders[0].bid_count).toBe(50);
    expect(orders[1].order_rank).toBe(2);
  });

  it("returns orders for different entity.id", () => {
    const orders = extractBidaskOrders(items, "B");

    expect(orders).toHaveLength(1);
    expect(orders[0].bid_count).toBe(10);
  });

  it("returns empty array when no match found", () => {
    const orders = extractBidaskOrders(items, "Z");
    expect(orders).toEqual([]);
  });

  it("returns empty array for empty items", () => {
    const orders = extractBidaskOrders([], "A");
    expect(orders).toEqual([]);
  });

  it("handles item with empty orders array", () => {
    const itemsWithEmpty = [
      makeBidaskItem({
        entity: { id: "C", meta: { type: "bidask" } },
        value: { orders: [] } as unknown as BidAskItem["value"],
      }),
    ];

    const orders = extractBidaskOrders(itemsWithEmpty, "C");
    expect(orders).toEqual([]);
  });

  it("matches entity.id as string", () => {
    const itemsWithStringId = [
      makeBidaskItem({ entity: { id: "123", meta: { type: "bidask" } } }),
    ];

    const orders = extractBidaskOrders(itemsWithStringId, "123");
    expect(orders).toHaveLength(2);
  });
});
