"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatNumber } from "@/lib/format";

export function WishlistLink() {
  const hydrated = useHydrated();
  const count = useWishlistStore((state) => state.ids.length);
  const visible = hydrated ? count : 0;

  return (
    <Link
      href="/wishlist"
      className="relative grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] hover:border-gold"
      aria-label="علاقه‌مندی‌ها"
    >
      <Heart className="size-4" />
      {visible > 0 ? (
        <span className="absolute -top-1 -left-1 grid min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink">
          {formatNumber(visible)}
        </span>
      ) : null}
    </Link>
  );
}
