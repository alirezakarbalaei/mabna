"use client";

import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";

import { useGetBidAsksQuery } from "@/redux/services/bidasks/bidasksApi";
import type { BidAskOrder } from "@/redux/services/bidasks/resTypes";
import { useExtractBidaskOrders } from "@/hooks/useExtractBidaskOrders";
import { VirtualTable } from "../../../components/Table/VirtualTable";
import { CellControl } from "../../../components/Table/CellControl";

const columnHelper = createColumnHelper<BidAskOrder>();

const columns = [
  columnHelper.accessor("ask_count", {
    header: "دستور",
    size: 50,
    minSize: 40,
    cell: (info) => <span
     className="text-green-600"
    >
      <CellControl value={info.getValue()} />
    </span>,
  }),
   columnHelper.accessor("ask_volume", {
    header: "تعداد",
    size: 80,
    minSize: 60,
    cell: (info) => <span
     className="text-green-600"
    >
      <CellControl value={info.getValue()} locale="fa-IR" />
    </span>,
  }),
   columnHelper.accessor("ask_price", {
    header: "خرید",
    size: 80,
    minSize: 60,
    cell: (info) => <span
     className="text-green-600"
    >
      <CellControl value={info.getValue()} locale="fa-IR" />
    </span>,
  }),
  columnHelper.accessor("bid_price", {
    header: "فروش",
    size: 80,
    minSize: 60,
    cell: (info) => <span
     className="text-red-600"
    >
      <CellControl value={info.getValue()} locale="fa-IR" />
    </span>,
  }),
   columnHelper.accessor("bid_volume", {
    header: "تعداد",
    size: 80,
    minSize: 60,
    cell: (info) => <span
     className="text-red-600"
    >
      <CellControl value={info.getValue()} locale="fa-IR" />
    </span>,
  }),
   columnHelper.accessor("bid_count", {
    header: "دستور",
    size: 80,
    minSize: 60,
    meta: { headerClassName: "!text-left", cellClassName: "text-left" },
    cell: (info) => <span
     className="text-red-600"
    >
      <CellControl value={info.getValue()} />
    </span>,
  }),
];

export function BidasksTable({ assetId }: { assetId: string }) {
  const { data: bidasksData } = useGetBidAsksQuery();
  const orders = useExtractBidaskOrders(bidasksData, assetId);

  return (
    <div className=" overflow-hidden">
      <div className="p-3 mb-2 border bg-card">
        <h2 className="font-semibold text-md">عرضه و تقاضا</h2>
      </div>
      <VirtualTable
        data={orders}
        columns={columns as ColumnDef<BidAskOrder, unknown>[]}
        rowHeight={40}
        height="300px"
        emptyText="داده‌ای یافت نشد."
      />
    </div>
  );
}
