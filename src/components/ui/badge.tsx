import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-medium text-gold-deep backdrop-blur-sm dark:text-gold-soft",
        className,
      )}
      {...props}
    />
  );
}