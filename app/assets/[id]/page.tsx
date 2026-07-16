"use client";

import { useParams } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { useAssetDetail } from "@/hooks/useAssetDetail";
import { BidasksTable } from "@/components/bidasks-table";
import { DetailRow } from "@/components/detail-row";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function AssetDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { asset, trade, isLoading, isError } = useAssetDetail(id);

  return (
    <div className="flex flex-1 items-start justify-center pt-3 px-4 bg-zinc-50 font-sans dark:bg-black">
      <div className="w-full max-w-6xl p-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="text-blue-500">
              <BreadcrumbLink href="/">لیست دارایی ها</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem className="text-blue-500">
              <BreadcrumbPage>
                {asset?.value?.trade_symbol ?? id}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {isLoading && (
          <p className="text-sm text-muted-foreground">Loading...</p>
        )}
        {isError && (
          <p className="text-sm text-red-500">Failed to load asset.</p>
        )}

        {!isLoading && !isError && !asset?.value && (
          <p className="text-sm text-muted-foreground">Asset not found.</p>
        )}

        {!isLoading && !isError && asset?.value && (
          <>
            <div className="border rounded-lg p-4 mt-3">
              <h2 className="font-semibold text-lg border-b pb-2 mb-3">
                اطلاعات دارایی
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">نماد: </span>
                  <span className="font-medium">
                    {asset.value.trade_symbol}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">نام شرکت: </span>
                  <span className="font-medium">{asset.value.title}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">نماد انگلیسی: </span>
                  <span className="font-medium">
                    {asset.value.english_trade_symbol}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">نام انگلیسی: </span>
                  <span className="font-medium">
                    {asset.value.english_title ?? "-"}
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3">
              <div className="border rounded-lg p-4 space-y-3 h-full">
                <h2 className="font-semibold text-lg border-b pb-2">
                  اطلاعات معاملات
                </h2>
                {trade ? (
                  <>
                    <DetailRow
                      label="پایانی:"
                      value={trade.close_price?.toLocaleString() ?? "-"}
                    />
                    <Separator />
                    <DetailRow
                      label="بیشترین:"
                      value={
                        <span
                          className={
                            (trade.high_price ?? 0) >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          }
                        >
                          %{trade.high_price?.toLocaleString() ?? "-"}
                        </span>
                      }
                    />
                    <Separator />
                    <DetailRow
                      label="کمترین:"
                      value={
                        <span
                          className={
                            (trade.low_price ?? 0) >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          }
                        >
                          {trade.low_price?.toLocaleString() ?? "-"}
                        </span>
                      }
                    />
                    <Separator />
                    <DetailRow
                      label="اولین:"
                      value={trade.open_price?.toLocaleString() ?? "-"}
                    />
                    <Separator />
                    <DetailRow
                      label="آخرین:"
                      value={trade.real_close_price?.toLocaleString() ?? "-"}
                    />
                    <Separator />
                    <DetailRow
                      label="حجم:"
                      value={trade.volume?.toLocaleString() ?? "-"}
                    />
                    <Separator />
                    <DetailRow
                      label="ارزش:"
                      value={trade.value?.toLocaleString() ?? "-"}
                    />
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground text-center">
                    داده‌ای یافت نشد.
                  </p>
                )}
              </div>
              <BidasksTable assetId={String(asset.entity.id)} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
