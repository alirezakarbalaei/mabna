interface CellControlProps {
  value: unknown;
  fallback?: string;
  locale?: string;
}

export function CellControl({ value, fallback = "-", locale }: CellControlProps) {
  if (value === null || value === undefined || value === "") return fallback;
  if (typeof value === "number" && locale) return value.toLocaleString(locale);
  return String(value);
}
