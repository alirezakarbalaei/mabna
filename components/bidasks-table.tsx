"use client";

import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";

import { useGetBidAsksQuery } from "@/redux/services/bidasks/bidasksApi";
import type { BidAskOrder } from "@/redux/services/bidasks/resTypes";
import { useExtractBidaskOrders } from "@/hooks/useExtractBidaskOrders";
import { VirtualTable } from "./virtual-table";
import { CellControl } from "./cell-control";

const columnHelper = createColumnHelper<BidAskOrder>();

const columns = [
  columnHelper.accessor("order_rank", {
    header: "دستور",
    size: 50,
    minSize: 40,
    cell: (info) => <CellControl value={info.getValue()} />,
  }),
  columnHelper.accessor("bid_count", {
    header: "تعداد",
    size: 80,
    minSize: 60,
    cell: (info) => <CellControl value={info.getValue()} />,
  }),
];

export function BidasksTable({ assetId }: { assetId: string }) {
  const { data: bidasksData } = useGetBidAsksQuery();
  const orders = useExtractBidaskOrders(bidasksData, assetId);

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="p-3 border-b">
        <h2 className="font-semibold text-lg">عرضه و تقاضا</h2>
      </div>
      <VirtualTable
        data={orders}
        columns={columns as ColumnDef<BidAskOrder, unknown>[]}
        rowHeight={40}
        height="calc(100vh - 280px)"
        emptyText="داده‌ای یافت نشد."
      />
    </div>
  );
}
