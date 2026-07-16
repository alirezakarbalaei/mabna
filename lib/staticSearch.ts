"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";
import { useDebouncedCallback } from "@/hooks/useDebouncer";

export function useStaticSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const query = searchParams.get("q") ?? "";

  const isDetailPage = pathname.startsWith("/assets/");

  const applySearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("q", value);
      } else {
        params.delete("q");
      }
      startTransition(() => {
        if (isDetailPage) {
          router.push(`/?${params.toString()}`);
        } else {
          router.replace(`/?${params.toString()}`);
        }
      });
    },
    [router, searchParams, isDetailPage]
  );

  const setSearch = useDebouncedCallback(applySearch, 300);

  return { query, setSearch, isPending };
}
