"use client";

import { useParams, useRouter } from "next/navigation";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useGetAssetDetailQuery } from "@/redux/services/assets/assetsApi";

export default function AssetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: asset, isLoading, isError } = useGetAssetDetailQuery({ id });

  return (
    <div className="flex flex-1 items-start justify-center py-16 px-4 bg-zinc-50 font-sans dark:bg-black">
      <div className="w-full max-w-3xl p-6">
        <button
          onClick={() => router.back()}
          className="mb-6 text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          &rarr; بازگشت
        </button>

        <h1 className="text-2xl font-bold mb-6">Asset Detail</h1>

        {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
        {isError && (
          <p className="text-sm text-red-500">Failed to load asset.</p>
        )}

        {!isLoading && !isError && !asset?.value && (
          <p className="text-sm text-muted-foreground">Asset not found.</p>
        )}

        {!isLoading && !isError && asset?.value && (
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-40">Field</TableHead>
                  <TableHead>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">ID</TableCell>
                  <TableCell>{asset.id}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Title</TableCell>
                  <TableCell>{asset.value.title}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Short Title</TableCell>
                  <TableCell>{asset.value.short_title}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Trade Symbol</TableCell>
                  <TableCell>{asset.value.trade_symbol}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">English Symbol</TableCell>
                  <TableCell>{asset.value.english_trade_symbol}</TableCell>
                </TableRow>
                {asset.value.english_title && (
                  <TableRow>
                    <TableCell className="font-medium">English Title</TableCell>
                    <TableCell>{asset.value.english_title}</TableCell>
                  </TableRow>
                )}
                {asset.value.english_short_title && (
                  <TableRow>
                    <TableCell className="font-medium">English Short Title</TableCell>
                    <TableCell>{asset.value.english_short_title}</TableCell>
                  </TableRow>
                )}
                <TableRow>
                  <TableCell className="font-medium">Entity ID</TableCell>
                  <TableCell>{asset.entity.id}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Entity Type</TableCell>
                  <TableCell>{asset.entity.meta.type}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">State</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        asset.meta.state === "updated"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                          : asset.meta.state === "deleted"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                      }`}
                    >
                      {asset.meta.state}
                    </span>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Version</TableCell>
                  <TableCell>{asset.meta.version}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Inserted</TableCell>
                  <TableCell>{asset.meta.insert_date_time}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Updated</TableCell>
                  <TableCell>{asset.meta.update_date_time}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Meta Type</TableCell>
                  <TableCell>{asset.meta.type}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
