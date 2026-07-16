import { useMemo } from "react";
import { useGetAssetsQuery } from "@/redux/services/assets/assetsApi";
import { useGetTradesQuery } from "@/redux/services/trades/tradesApi";
import type { AssetItem } from "@/redux/services/assets/resTypes";
import type { TradeItem } from "@/redux/services/trades/resTypes";

export function findAssetById(items: AssetItem[], id: string): AssetItem | null {
  return items.find((item) => String(item.id) === id) ?? null;
}

export function findTradeByEntityId(
  items: TradeItem[],
  entityId: string
): TradeItem | null {
  return items.find((item) => String(item.entity.id) === entityId) ?? null;
}

export function useAssetDetail(id: string) {
  const {
    data: assetsData,
    isLoading,
    isError,
  } = useGetAssetsQuery();
  const { data: tradesData } = useGetTradesQuery();

  const asset = useMemo(
    () => findAssetById(assetsData?.items ?? [], id),
    [assetsData, id]
  );

  const trade = useMemo(() => {
    if (!asset) return null;
    return findTradeByEntityId(
      tradesData?.items ?? [],
      asset.entity.id
    )?.value ?? null;
  }, [tradesData, asset]);

  return { asset, trade, isLoading, isError };
}
