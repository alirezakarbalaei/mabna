import type { EntityRef, ItemMeta, ListResponse } from "@/types";

export type TradeItem = {
  id: string;
  entity: EntityRef;
  type: string;
  value: {
    start_date_time: string;
    end_date_time: string;
    instrument: EntityRef;
    close_price: number;
    close_price_change: number;
    close_price_change_percent: number;
    real_close_price?: number;
    real_close_price_change?: number;
    real_close_price_change_percent?: number;
    open_price: number;
    low_price: number;
    high_price: number;
    trade_count: number;
    buyer_count: number;
    volume: number;
    value: number;
  };
  meta: ItemMeta;
};

export type TradeListResponse = ListResponse<TradeItem>;
