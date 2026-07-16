import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number | null | undefined): string {
  if (value == null) return "-";

  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  if (abs >= 1_000_000_000) {
    const n = abs / 1_000_000_000;
    const int = Math.floor(n);
    const frac = Math.floor((n - int) * 1000);
    return `${sign}${int}/${String(frac).padStart(3, "0")} B`;
  }

  if (abs >= 1_000_000) {
    const n = abs / 1_000_000;
    const int = Math.floor(n);
    const frac = Math.floor((n - int) * 1000);
    return `${sign}${int}/${String(frac).padStart(3, "0")} M`;
  }

  if (abs >= 1_000) {
    const n = abs / 1_000;
    const int = Math.floor(n);
    const frac = Math.floor((n - int) * 100);
    return `${sign}${int}/${String(frac).padStart(2, "0")} K`;
  }

  return `${sign}${abs}`;
}
