import type { EntityRef, ItemMeta, ListResponse } from "@/types";

export type CurrencyItem = {
  id: string;
  entity: EntityRef;
  type: string;
  value: {
    title: string;
    english_title?: string;
    short_title: string;
    english_short_title?: string;
    trade_symbol: string;
    english_trade_symbol: string;
  };
  meta: ItemMeta;
};

export type CurrencyListResponse = ListResponse<CurrencyItem>;
