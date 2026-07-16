"use client";

import { useRef } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";

interface VirtualTableProps<T> {
  data: T[];
  columns: ColumnDef<T, unknown>[];
  rowHeight?: number;
  height?: string;
  overscan?: number;
  emptyText?: string;
  headerGap?: string;
  onRowClick?: (row: T) => void;
}

export function VirtualTable<T>({
  data,
  columns,
  rowHeight = 44,
  height = "calc(100vh - 200px)",
  overscan = 10,
  emptyText = "نتیجه ای یافت نشد.",
  headerGap,
  onRowClick,
}: VirtualTableProps<T>) {
  const parentRef = useRef<HTMLDivElement>(null);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const virtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => rowHeight,
    overscan,
  });

  return (
    <div
      ref={parentRef}
      className="overflow-auto"
      style={{ height }}
    >
      <table className="w-full text-sm">
        <thead className="sticky top-0 z-10 ">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border bg-card ">
              {headerGroup.headers.map((header) => {
                const meta = header.column.columnDef.meta as
                  | { headerClassName?: string }
                  | undefined;
                return (
                  <th
                    key={header.id}
                    className={`h-10 px-3 text-right align-middle font-medium whitespace-nowrap ${meta?.headerClassName ?? ""}`}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                );
              })}
            </tr>
          ))}
          {headerGap && (
            <tr>
              <td
                colSpan={columns.length}
                style={{ height: headerGap, padding: 0, border: "none" }}
              />
            </tr>
          )}
        </thead>
        <tbody className="bg-card border" >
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
                    className={`hover:bg-muted/50 transition-colors ${onRowClick ? "cursor-pointer" : ""}`}
                    style={{
                      height: rowHeight,
                      ...(virtualRow.index < data.length - 1 ? {
                        backgroundImage: "linear-gradient(to left, transparent 2%, var(--color-border) 2%, var(--color-border) 98%, transparent 98%)",
                        backgroundSize: "100% 1px",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "bottom",
                      } : {}),
                    }}
                    onClick={() => onRowClick?.(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => {
                      const meta = cell.column.columnDef.meta as
                        | { cellClassName?: string }
                        | undefined;
                      return (
                        <td
                          key={cell.id}
                          className={`p-2 align-middle whitespace-nowrap overflow-hidden ${meta?.cellClassName ?? ""}`}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      );
                    })}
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
              <td colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
