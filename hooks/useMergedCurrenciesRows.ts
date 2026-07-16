import { useMemo } from "react";
import type { CurrencyItem, CurrencyListResponse } from "@/redux/services/currencies/resTypes";
import type { TradeItem, TradeListResponse } from "@/redux/services/trades/resTypes";

export type AssetRow = CurrencyItem & {
  close_price: number | null;
  trading_value: number | null;
};

export type TradeEntry = { close_price: number; trading_value: number };

export function buildTradesMap(trades: TradeItem[]): Map<string, TradeEntry> {
  const map = new Map<string, TradeEntry>();
  for (const trade of trades) {
    map.set(trade.entity.id, {
      close_price: trade.value.close_price,
      trading_value: trade.value.value,
    });
  }
  return map;
}

export function mergeAssetsRows(
  currencies: CurrencyItem[],
  tradesMap: Map<string, TradeEntry>,
  search: string
): AssetRow[] {
  const query = search.trim().toLowerCase();
  return currencies
    .map((asset) => {
      const trade = tradesMap.get(asset.entity.id);
      return {
        ...asset,
        close_price: trade?.close_price ?? null,
        trading_value: trade?.trading_value ?? null,
      };
    })
    .filter((row) => {
      if (!query) return true;
      return (
        (row.value.trade_symbol ?? "").toLowerCase().includes(query) ||
        (row.value.title ?? "").toLowerCase().includes(query)
      );
    })
    .sort((a, b) => Number(a.id) - Number(b.id));
}

export function useMergedCurrenciesRows(
  assetsData: CurrencyListResponse | undefined,
  tradesData: TradeListResponse | undefined,
  search: string
): AssetRow[] {
  const tradesMap = useMemo(() => {
    return buildTradesMap(tradesData?.items ?? []);
  }, [tradesData]);

  return useMemo(() => {
    return mergeAssetsRows(assetsData?.items ?? [], tradesMap, search);
  }, [assetsData, tradesMap, search]);
}
