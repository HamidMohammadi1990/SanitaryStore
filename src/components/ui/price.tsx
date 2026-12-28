import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

interface PriceProps {
  amount: number;
  compareAt?: number;
  className?: string;
}

export function Price({ amount, compareAt, className }: PriceProps) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className="text-base font-semibold tracking-tight">{formatPrice(amount)}</span>
      {compareAt && compareAt > amount ? (
        <span className="text-sm text-[var(--muted)] line-through">{formatPrice(compareAt)}</span>
      ) : null}
    </div>
  );
}
