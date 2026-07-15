"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type User = {
  id: number;
  name: string;
  email: string;
  age: number;
  status: "Active" | "Inactive";
};

const dummyUsers: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 28, status: "Active" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", age: 34, status: "Inactive" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", age: 22, status: "Active" },
  { id: 4, name: "Diana Prince", email: "diana@example.com", age: 31, status: "Active" },
  { id: 5, name: "Edward Norton", email: "edward@example.com", age: 45, status: "Inactive" },
  { id: 6, name: "Fiona Apple", email: "fiona@example.com", age: 27, status: "Active" },
  { id: 7, name: "George Lucas", email: "george@example.com", age: 52, status: "Active" },
  { id: 8, name: "Hannah Montana", email: "hannah@example.com", age: 19, status: "Inactive" },
  { id: 9, name: "Ivan Drago", email: "ivan@example.com", age: 38, status: "Active" },
  { id: 10, name: "Julia Roberts", email: "julia@example.com", age: 41, status: "Active" },
];

const columnHelper = createColumnHelper<User>();

const columns = [
  columnHelper.accessor("id", { header: "ID" }),
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("age", { header: "Age" }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      const isActive = info.getValue() === "Active";
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isActive
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
          }`}
        >
          {info.getValue()}
        </span>
      );
    },
  }),
];

export function UsersTable() {
  const table = useReactTable({
    data: dummyUsers,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
