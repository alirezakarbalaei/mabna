"use client";

import { useParams } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { useCurrencyDetail } from "@/hooks/useCurrencyDetail";
import { BidasksTable } from "@/modules/currencies/components/BidasksTable";
import { DetailRow } from "@/modules/currencies/components/DetailRow";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { CellControl } from "@/components/Table/CellControl";
import { formatCurrency } from "@/utils/currenciesModifiers";

export default function CurrencyDetail() {
  const params = useParams();
  const id = params.id as string;

  const { currency, trade, isLoading, isError } = useCurrencyDetail(id);

  return (
    <div className="flex flex-1 items-start justify-center pt-3 px-4  font-sans bg-background dark:bg-black">
      <div className="w-full max-w-6xl p-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="text-[#096eba]">
              <BreadcrumbLink href="/currencies">لیست دارایی ها</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem className="text-[#096eba]">
              <BreadcrumbPage className="text-[#096eba]" >
                {currency?.value?.trade_symbol ?? id}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {isLoading && (
          <p className="text-sm text-muted-foreground">درحال بارگزاری...</p>
        )}
        {isError && (
          <p className="text-sm text-red-500">خطا در بارگزاری دارایی.</p>
        )}

        {!isLoading && !isError && !currency?.value && (
          <p className="text-sm text-muted-foreground">دارایی یافت نشد.</p>
        )}

        {!isLoading && !isError && currency?.value && (
          <>
            <div className="border rounded-sm bg-card p-4 mt-3">
              <div className="flex gap-2 items-center  text-sm" >
                  <h2 className="font-semibold text-lg text-[#247EC1]">
                    {currency.value.trade_symbol}
                  </h2>
                  <span dir="ltr">
                    <CellControl value={formatCurrency(trade?.volume ?? 0)} locale="fa-IR" />
                  </span>
              </div>
               <h2 className="text-sm">
               {currency.value.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3">
              <div className="h-[300px] overflow-hidden">
                <div className="p-3 mb-2 border bg-card" >
                  <h2 className="text-md">
                    اطلاعات معاملات
                  </h2>
                </div>
                {trade ? (
                  <div className="border bg-red-card p-3 space-y-2 bg-card " >
                    <DetailRow
                      label="پایانی:"
                      value={trade.close_price?.toLocaleString() ?? "-"}
                    />
                    <Separator />
                    <DetailRow
                      label="بیشترین:"
                      value={trade.high_price?.toLocaleString() ?? "-"}
                    />
                    <Separator />
                    <DetailRow
                      label="کمترین:"
                      value={trade.low_price?.toLocaleString() ?? "-"}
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
                      value={formatCurrency(trade.volume)}
                    />
                    <Separator />
                    <DetailRow
                      label="ارزش:"
                      value={formatCurrency(trade.value)}
                    />
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center">
                    داده‌ای یافت نشد.
                  </p>
                )}
              </div>
              <BidasksTable assetId={String(currency.entity.id)} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
