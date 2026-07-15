"use client";

import { useMemo, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";

import { useGetAssetsQuery } from "@/redux/services/assets/assetsApi";
import { useGetTradesQuery } from "@/redux/services/trades/tradesApi";
import type { AssetItem } from "@/redux/services/assets/resTypes";

const columnHelper = createColumnHelper<AssetItem & { close_price: number | null; trading_value: number | null }>();

const columns = [
  columnHelper.accessor((row) => row.value.trade_symbol, {
    id: "trade_symbol",
    header: "نماد",
    size: 120,
    minSize: 80,
  }),
  columnHelper.accessor((row) => row.value.title, {
    id: "title",
    header: "نام شرکت",
    size: 300,
    minSize: 150,
  }),
  columnHelper.accessor("close_price", {
    header: "آخرین قیمت",
    size: 120,
    minSize: 100,
    cell: (info) => {
      const val = info.getValue();
      return val !== null ? val.toLocaleString("fa-IR") : "-";
    },
  }),
  columnHelper.accessor("trading_value", {
    header: "ارزش معاملات",
    size: 140,
    minSize: 100,
    cell: (info) => {
      const val = info.getValue();
      return val !== null ? val.toLocaleString("fa-IR") : "-";
    },
  }),
];

const ROW_HEIGHT = 44;

export function AssetsTable() {
  const { data: assetsData, isLoading, isError } = useGetAssetsQuery();
  const { data: tradesData } = useGetTradesQuery();
  const parentRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("q") ?? "";

  const tradesMap = useMemo(() => {
    const map = new Map<string, { close_price: number; trading_value: number }>();
    for (const trade of tradesData?.items ?? []) {
      map.set(trade.entity.id, {
        close_price: trade.value.close_price,
        trading_value: trade.value.value,
      });
    }
    return map;
  }, [tradesData]);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (assetsData?.items ?? [])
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
  }, [assetsData, tradesMap, search]);

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 20,
  });

  return (
    <div className="w-full max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Assets</h2>

      {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
      {isError && (
        <p className="text-sm text-red-500">Failed to load assets.</p>
      )}

      {!isLoading && !isError && (
        <div className="border rounded-lg overflow-hidden">
          <div
            ref={parentRef}
            className="overflow-auto"
            style={{ height: "calc(100vh - 200px)" }}
          >
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10 bg-background">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="border-b">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="h-10 px-2 text-right align-middle font-medium whitespace-nowrap"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {virtualizer.getVirtualItems().length > 0 ? (
                  <>
                    <tr>
                      <td
                        colSpan={columns.length}
                        style={{
                          height: virtualizer.getVirtualItems()[0]?.start ?? 0,
                          padding: 0,
                          border: "none",
                        }}
                      />
                    </tr>
                    {virtualizer.getVirtualItems().map((virtualRow) => {
                      const row = table.getRowModel().rows[virtualRow.index];
                      return (
                        <tr
                          key={row.id}
                          data-index={virtualRow.index}
                          ref={(node) => virtualizer.measureElement(node)}
                          className="border-b cursor-pointer hover:bg-muted/50 transition-colors"
                          onClick={() => router.push(`/assets/${row.original.id}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`)}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <td
                              key={cell.id}
                              className="p-2 align-middle whitespace-nowrap"
                            >
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                              )}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                    <tr>
                      <td
                        colSpan={columns.length}
                        style={{
                          height:
                            virtualizer.getTotalSize() -
                            (virtualizer.getVirtualItems().at(-1)?.end ?? 0),
                          padding: 0,
                          border: "none",
                        }}
                      />
                    </tr>
                  </>
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
