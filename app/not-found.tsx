"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, TrendingDown } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-4 dark:bg-black">
      <div className="relative w-full max-w-md text-center">
        <svg
          viewBox="0 0 400 180"
          className="mx-auto mb-8 w-full max-w-sm opacity-15"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 20 60 L 80 50 L 140 70 L 180 40 L 220 80 L 260 55 L 300 100 L 340 90 L 370 140"
            className="text-red-500"
          />
          <path
            d="M 20 60 L 80 50 L 140 70 L 180 40 L 220 80 L 260 55 L 300 100 L 340 90 L 370 140 L 370 170 L 20 170 Z"
            fill="url(#chartGrad)"
            stroke="none"
          />
          <circle cx="370" cy="140" r="5" className="fill-red-500" stroke="none" />
        </svg>

        <div className="relative">
          <span className="block text-[8rem] font-bold leading-none tracking-tighter text-red-500/20 dark:text-red-500/15">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <TrendingDown className="size-16 text-red-400/60" />
          </div>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-foreground">
          صفحه یافت نشد
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          به نظر می‌رسد این صفحه از لیست دارایی‌ها حذف شده است.
          <br />
          می‌توانید به صفحه اصلی بازگردید و دارایی مورد نظر خود را جستجو کنید.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            className={buttonVariants({ variant: "outline", size: "lg" })}
            onClick={() => router.back()}
          >
          <ArrowRight className="size-4" />
            بازگشت
          </button>
          <Link
            href="/currencies"
            className={buttonVariants({ size: "lg" })}
          >
            لیست دارایی ها
          </Link>
        </div>

      </div>
    </div>
  );
}
