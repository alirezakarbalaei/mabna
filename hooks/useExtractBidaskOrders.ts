import { useMemo } from "react";
import type { BidAskOrder, BidAskItem, BidAskListResponse } from "@/redux/services/bidasks/resTypes";

export function extractBidaskOrders(
  items: BidAskItem[],
  assetId: string
): BidAskOrder[] {
  const matched = items.find((item) => String(item.entity.id) === assetId);
  return matched?.value?.orders ?? [];
}

export function useExtractBidaskOrders(
  bidasksData: BidAskListResponse | undefined,
  assetId: string
): BidAskOrder[] {
  return useMemo(() => {
    return extractBidaskOrders(bidasksData?.items ?? [], assetId);
  }, [bidasksData, assetId]);
}
