"use client";

import { useRef } from "react";
import { Search, X } from "lucide-react";
import { useStaticSearch } from "@/lib/staticSearch";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { ChartArrowSvg } from "@/app/assets/svg/ChartArrowSvg";

export function CurrenciesNavbar() {
  const { query, setSearch, isPending } = useStaticSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <nav className="sticky top-0 z-50 border-b bg-[#212835]">
      <div className="w-full max-w-5xl mx-auto flex items-center gap-4 px-6 h-14">
         <Link
           href='/'
           className="flex items-center gap-2 text-card text-md"
          >
          <ChartArrowSvg width={24} />
            صفحه اصلی
          </Link> 
          <Separator orientation="vertical"  />
        <span className="text-sm text-white font-semibold whitespace-nowrap">لیست دارایی ها</span>
        <div className="relative flex-1 w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            placeholder="جستجو نام نماد، نام شرکت"
            defaultValue={query}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-1.5 ps-9 pe-8 text-sm rounded-sm bg-[#424f6b] text-white placeholder:text-white focus:outline-none focus:ring-1 focus:ring-ring"
          />
          {query && !isPending && (
            <button
              onClick={() => {
                if (inputRef.current) inputRef.current.value = "";
                setSearch("");
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-0.5 rounded-sm text-white hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          {isPending && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
          )}
        </div>
      </div>
    </nav>
  );
}
