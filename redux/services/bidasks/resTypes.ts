import type { EntityRef, ItemMeta, ListResponse } from "@/types";

export type BidAskOrder = {
  order_rank: number;
  ask_count?: number;
  ask_volume?: number;
  ask_price?: number;
  bid_count?: number;
  bid_volume?: number;
  bid_price?: number;
};

export type BidAskItem = {
  id: string;
  entity: EntityRef;
  type: string;
  value: {
    start_date_time: string;
    end_date_time: string;
    instrument: EntityRef;
    orders: BidAskOrder[];
  };
  meta: ItemMeta;
};

export type BidAskListResponse = ListResponse<BidAskItem>;
