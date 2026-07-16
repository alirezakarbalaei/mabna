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

  const isAssetsPage = pathname === "/currencies";
  const isDetailPage = /^\/currencies\/[^/]+$/.test(pathname);

  const applySearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (value) {
        params.set("q", value);
        if (isDetailPage) {
          const id = pathname.split("/").pop();
          if (id) params.set("prev_asset", id);
        }
      } else {
        params.delete("q");
        const prevAsset = params.get("prev_asset");
        if (prevAsset) {
          params.delete("prev_asset");
          startTransition(() => {
            router.push(`/currencies/${prevAsset}`);
          });
          return;
        }
        params.delete("prev_asset");
      }

      const qs = params.toString();

      startTransition(() => {
        if (isDetailPage) {
          router.push(`/currencies${qs ? `?${qs}` : ""}`);
        } else if (isAssetsPage) {
          router.replace(`/currencies${qs ? `?${qs}` : ""}`);
        } else {
          router.replace(`/?${qs}`);
        }
      });
    },
    [router, searchParams, isAssetsPage, isDetailPage, pathname]
  );

  const setSearch = useDebouncedCallback(applySearch, 300);

  return { query, setSearch, isPending };
}
