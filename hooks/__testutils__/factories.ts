import type { CurrencyItem } from "@/redux/services/currencies/resTypes";
import type { TradeItem } from "@/redux/services/trades/resTypes";

export function makeAsset(overrides: Partial<CurrencyItem> = {}): CurrencyItem {
  return {
    id: "1",
    entity: { id: "A", meta: { type: "instrument" } },
    type: "instrument",
    value: {
      title: "فولاد مبارکه",
      short_title: "فولاد",
      trade_symbol: "فولاد",
      english_trade_symbol: "Foolad",
      english_title: "Mobarakeh Steel",
    },
    meta: {
      version: 1,
      state: "active",
      insert_date_time: "2025-01-01",
      update_date_time: "2025-01-01",
      type: "instrument",
    },
    ...overrides,
  } as CurrencyItem;
}

export function makeTrade(overrides: Partial<TradeItem> = {}): TradeItem {
  return {
    id: "10",
    entity: { id: "A", meta: { type: "trade" } },
    type: "trade",
    value: {
      start_date_time: "2025-01-01",
      end_date_time: "2025-01-01",
      instrument: { id: "A", meta: { type: "instrument" } },
      close_price: 100,
      close_price_change: 5,
      close_price_change_percent: 5,
      open_price: 95,
      low_price: 90,
      high_price: 105,
      trade_count: 1000,
      buyer_count: 500,
      volume: 100000,
      value: 5000,
    },
    meta: {
      version: 1,
      state: "active",
      insert_date_time: "2025-01-01",
      update_date_time: "2025-01-01",
      type: "trade",
    },
    ...overrides,
  } as TradeItem;
}
