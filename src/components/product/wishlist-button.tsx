"use client";

import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist.store";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/hooks/use-hydrated";

export function WishlistButton({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const hydrated = useHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const toggle = useWishlistStore((state) => state.toggle);
  const active = hydrated && ids.includes(productId);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(productId);
      }}
      className={cn(
        "grid size-9 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-ink transition-colors hover:border-gold hover:text-gold-deep dark:text-ivory",
        className,
      )}
      aria-pressed={active}
      aria-label={active ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
    >
      <Heart className={cn("size-4", active && "fill-gold text-gold")} />
    </button>
  );
}
