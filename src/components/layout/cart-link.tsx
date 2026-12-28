"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { selectCartCount, useCartStore } from "@/store/cart.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatNumber } from "@/lib/format";

export function CartLink() {
  const hydrated = useHydrated();
  const count = useCartStore((state) => selectCartCount(state.items));
  const visible = hydrated ? count : 0;

  return (
    <Link
      href="/cart"
      className="relative grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:border-gold"
      aria-label="سبد خرید"
    >
      <ShoppingBag className="size-4" />
      {visible > 0 ? (
        <span className="absolute -top-1 -left-1 grid min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink">
          {formatNumber(visible)}
        </span>
      ) : null}
    </Link>
  );
}
