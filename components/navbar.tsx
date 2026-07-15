"use client";

import { useStaticSearch } from "@/lib/staticSearch";

export function Navbar() {
  const { query, setSearch, isPending } = useStaticSearch();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full max-w-5xl mx-auto flex items-center gap-4 px-6 h-14">
        <span className="text-sm font-semibold whitespace-nowrap">لیست دارایی ها</span>
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="جستجو بر اساس نماد یا نام شرکت..."
            defaultValue={query}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-1.5 text-sm border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {isPending && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
          )}
        </div>
      </div>
    </nav>
  );
}
