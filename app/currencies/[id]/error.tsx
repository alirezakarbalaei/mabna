"use client";

import Link from "next/link";

export default function CurrencyDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
      <p className="text-lg font-medium text-red-500">خطا در بارگزاری جزئیات</p>
      <p className="text-sm text-muted-foreground">{error.message}</p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="px-4 py-2 rounded-lg bg-[#096eba] text-white text-sm hover:bg-[#075a9e] transition-colors"
        >
          تلاش مجدد
        </button>
        <Link
          href="/currencies"
          className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors"
        >
          بازگشت به لیست
        </Link>
      </div>
    </div>
  );
}
