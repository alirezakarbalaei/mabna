import { useMemo } from "react";
import { useGetCurrenciesQuery } from "@/redux/services/currencies/currenciesApi";
import { useGetTradesQuery } from "@/redux/services/trades/tradesApi";
import type { CurrencyItem } from "@/redux/services/currencies/resTypes";
import type { TradeItem } from "@/redux/services/trades/resTypes";

export function findCurrencyById(items: CurrencyItem[], id: string): CurrencyItem | null {
  return items.find((item) => String(item.id) === id) ?? null;
}

export function findTradeByEntityId(
  items: TradeItem[],
  entityId: string
): TradeItem | null {
  return items.find((item) => String(item.entity.id) === entityId) ?? null;
}

export function useCurrencyDetail(id: string) {
  const {
    data: assetsData,
    isLoading,
    isError,
  } = useGetCurrenciesQuery();
  const { data: tradesData } = useGetTradesQuery();

  const currency = useMemo(
    () => findCurrencyById(assetsData?.items ?? [], id),
    [assetsData, id]
  );

  const trade = useMemo(() => {
    if (!currency) return null;
    return findTradeByEntityId(
      tradesData?.items ?? [],
      currency.entity.id
    )?.value ?? null;
  }, [tradesData, currency]);

  return { currency, trade, isLoading, isError };
}
