"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";

import { useGetAssetsQuery } from "@/redux/services/assets/assetsApi";
import { useGetTradesQuery } from "@/redux/services/trades/tradesApi";
import { useMergedAssetsRows, type AssetRow } from "@/hooks/useMergedAssetsRows";
import { VirtualTable } from "./virtual-table";
import { CellControl } from "./cell-control";

const columnHelper = createColumnHelper<AssetRow>();

const columns = [
  columnHelper.accessor((row) => row.value.trade_symbol, {
    id: "trade_symbol",
    header: "نماد",
    size: 120,
    minSize: 80,
    cell: (info) => <span className="text-[#096eba]" >
      <CellControl value={info.getValue()} />
    </span>,
  }),
  columnHelper.accessor((row) => row.value.title, {
    id: "title",
    header: "نام شرکت",
    size: 300,
    minSize: 150,
    cell: (info) => <CellControl value={info.getValue()} />,
  }),
  columnHelper.accessor("close_price", {
    header: "آخرین قیمت",
    size: 120,
    minSize: 100,
    cell: (info) => <CellControl value={info.getValue()} locale="fa-IR" />,
  }),
  columnHelper.accessor("trading_value", {
    header: "ارزش معاملات",
    size: 140,
    minSize: 100,
    cell: (info) => <CellControl value={info.getValue()} locale="fa-IR" />,
  }),
];

export function AssetsTable() {
  const { data: assetsData, isLoading, isError } = useGetAssetsQuery();
  const { data: tradesData } = useGetTradesQuery();
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("q") ?? "";

  const rows = useMergedAssetsRows(assetsData, tradesData, search);


  return (
    <div className="w-full max-w-5xl mx-auto p-6">
      {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
      {isError && (
        <p className="text-sm text-red-500">Failed to load assets.</p>
      )}

      {!isLoading && !isError && (
        <div className="border rounded-lg overflow-hidden">
          <VirtualTable
            data={rows}
            columns={columns as ColumnDef<AssetRow, unknown>[]}
            rowHeight={44}
            height="calc(100vh - 200px)"
            overscan={20}
            onRowClick={(row) =>
              router.push(
                `/assets/${row.id}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`
              )
            }
          />
        </div>
      )}
    </div>
  );
}
