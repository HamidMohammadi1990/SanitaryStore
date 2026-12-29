"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { ProductCard } from "./product-card";
import { WishlistPageSkeleton } from "@/components/ui/page-skeleton";
import { formatNumber } from "@/lib/format";

export function WishlistView() {
  const hydrated = useHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const remove = useWishlistStore((state) => state.remove);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!hydrated || !ready) {
    return <WishlistPageSkeleton />;
  }

  const list = products.filter((product) => ids.includes(product.id));

  if (!list.length) {
    return (
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] px-6 py-16 text-center shadow-[var(--shadow-soft)] sm:px-12 sm:py-20">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-gold/10 to-transparent"
          aria-hidden
        />
        <span className="relative mx-auto grid size-16 place-items-center rounded-full border border-gold/25 bg-gold/12 text-gold-deep dark:text-gold-soft">
          <Heart className="size-7" aria-hidden />
        </span>
        <h2 className="heading-display relative mt-6 text-2xl font-semibold sm:text-3xl">لیست علاقه‌مندی خالی است</h2>
        <p className="relative mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--muted)]">
          با زدن قلب روی کارت محصول، کالا اینجا ذخیره می‌شود تا بعداً مقایسه یا خرید کنید.
        </p>
        <Link href="/products" className="relative mt-8 inline-flex">
          <Button>
            <ShoppingBag className="size-4" aria-hidden />
            مرور فروشگاه
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] px-5 py-5 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
            <Heart className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="heading-display text-xl font-semibold sm:text-2xl">
              {formatNumber(list.length)} محصول ذخیره‌شده
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">با دکمهٔ حذف یا قلب، کالا از این لیست برداشته می‌شود.</p>
          </div>
        </div>
        <Link href="/products" className="inline-flex shrink-0">
          <Button variant="outline" size="sm">
            <ShoppingBag className="size-4" aria-hidden />
            ادامه خرید
          </Button>
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
        {list.map((product) => (
          <div key={product.id} className="flex flex-col gap-2">
            <ProductCard product={product} />
            <button
              type="button"
              onClick={() => remove(product.id)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs text-[var(--muted)] transition hover:border-gold/40 hover:text-gold-deep dark:hover:text-gold-soft"
            >
              <Trash2 className="size-3.5" aria-hidden />
              حذف از علاقه‌مندی
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
