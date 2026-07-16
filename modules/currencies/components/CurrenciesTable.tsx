"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";

import { useGetCurrenciesQuery } from "@/redux/services/currencies/currenciesApi";
import { useGetTradesQuery } from "@/redux/services/trades/tradesApi";
import { useMergedCurrenciesRows, type AssetRow } from "@/hooks/useMergedCurrenciesRows";
import { VirtualTable } from "../../../components/Table/VirtualTable";
import { CellControl } from "../../../components/Table/CellControl";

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

export function CurrenciesTable() {
  const { data: CurrenciesData, isLoading, isError } = useGetCurrenciesQuery();
  const { data: tradesData } = useGetTradesQuery();
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("q") ?? "";

  const rows = useMergedCurrenciesRows(CurrenciesData, tradesData, search);


  return (
    <div className="w-full max-w-5xl mx-auto p-6">
      {isLoading && <p className="text-sm text-muted-foreground">درحال بارگزاری...</p>}
      {isError && (
        <p className="text-sm text-red-500">خطا در بارگزاری دارایی ها.</p>
      )}

      {!isLoading && !isError && (
          <VirtualTable
            data={rows}
            columns={columns as ColumnDef<AssetRow, unknown>[]}
            rowHeight={44}
            height="calc(100vh - 200px)"
            headerGap="10px"
            overscan={20}
            onRowClick={(row) => {
              const params = new URLSearchParams(searchParams.toString());
              params.delete("prev_asset");
              const qs = params.toString();
              router.push(`/currencies/${row.id}${qs ? `?${qs}` : ""}`);
            }}
          />
      )}
    </div>
  );
}
