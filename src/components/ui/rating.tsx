import { Star } from "lucide-react";
import { formatNumber } from "@/lib/format";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
      <Star className="size-3.5 fill-gold text-gold" />
      <span className="font-medium text-ink dark:text-ivory">{value.toFixed(1)}</span>
      {count !== undefined ? <span>({formatNumber(count)} نظر)</span> : null}
    </div>
  );
}
