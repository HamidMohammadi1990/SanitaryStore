"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useCartStore, selectCartCount, selectCartTotal } from "@/store/cart.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { formatNumber, formatPrice } from "@/lib/format";
import { FINISH_LABELS, SITE } from "@/lib/constants";
import { catalogImage } from "@/lib/catalog-images";
import { products } from "@/data/products";
import { AppImage } from "@/components/media/app-image";
import { PageLoader } from "@/components/ui/page-loader";
import type { CartItem } from "@/models";

function cartItemImage(item: CartItem) {
  const fromCatalog = products.find((product) => product.id === item.productId)?.images[0];
  if (fromCatalog) return fromCatalog;
  if (item.image.startsWith("/")) return item.image;
  return catalogImage.faucet;
}

export function CartView() {
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remove = useCartStore((state) => state.remove);
  const total = selectCartTotal(items);
  const count = selectCartCount(items);
  const freeShip = total >= SITE.freeShippingFrom;
  const shipProgress = Math.min(100, Math.round((total / SITE.freeShippingFrom) * 100));

  if (!hydrated) {
    return <PageLoader variant="default" compact />;
  }

  if (!items.length) {
    return (
      <EmptyState
        title="سبد خرید خالی است"
        description="از فروشگاه خورشید محصول اضافه کنید."
        action={
          <Link href="/products">
            <Button>
              <ShoppingBag className="size-4" aria-hidden />
              مشاهده محصولات
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)] lg:items-start">
      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={`${item.productId}-${item.finish}`}
            className="flex gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-soft)] sm:gap-5 sm:p-5"
          >
            <Link
              href={`/order/${item.slug}`}
              className="size-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] sm:size-32"
            >
              <AppImage src={cartItemImage(item)} alt={item.name} className="h-full w-full" sizes="128px" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/order/${item.slug}`}
                    className="heading-display line-clamp-2 text-[0.95rem] font-semibold leading-6 sm:text-lg"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-2 inline-flex rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]">
                    {FINISH_LABELS[item.finish]}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`حذف ${item.name} از سبد`}
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-500"
                  onClick={() => remove(item.productId, item.finish)}
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="inline-flex items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] p-0.5">
                  <button
                    type="button"
                    className="grid size-8 cursor-pointer place-items-center rounded-xl transition hover:bg-gold/15"
                    aria-label="کم کردن تعداد"
                    onClick={() => setQuantity(item.productId, item.finish, item.quantity - 1)}
                  >
                    <Minus className="size-3.5" aria-hidden />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
                  <button
                    type="button"
                    className="grid size-8 cursor-pointer place-items-center rounded-xl transition hover:bg-gold/15"
                    aria-label="افزودن تعداد"
                    onClick={() => setQuantity(item.productId, item.finish, item.quantity + 1)}
                  >
                    <Plus className="size-3.5" aria-hidden />
                  </button>
                </div>
                <Price amount={item.price * item.quantity} className="text-start" />
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="h-fit rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] lg:sticky lg:top-24">
        <h2 className="heading-display text-xl font-semibold sm:text-2xl">خلاصه سفارش</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">{formatNumber(count)} قلم در سبد</p>

        <div className="mt-5 space-y-3 border-t border-[var(--line)] pt-5 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-[var(--muted)]">جمع محصولات</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[var(--muted)]">ارسال</span>
            <span>{freeShip ? "رایگان" : "پس از ثبت سفارش"}</span>
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-[var(--surface-2)] p-4">
          <p className="flex items-center gap-2 text-xs font-medium text-gold-deep dark:text-gold-soft">
            <Truck className="size-4" aria-hidden />
            {freeShip ? "ارسال تهران رایگان است" : "تا ارسال رایگان تهران"}
          </p>
          {!freeShip ? (
            <>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
                <div className="h-full rounded-full bg-gold" style={{ width: `${shipProgress}%` }} />
              </div>
              <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                با {formatPrice(SITE.freeShippingFrom - total)} خرید بیشتر، ارسال تهران رایگان می‌شود.
              </p>
            </>
          ) : (
            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">ارسال این سفارش در تهران رایگان است.</p>
          )}
        </div>

        <div className="mt-5 flex items-baseline justify-between border-t border-[var(--line)] pt-5">
          <span className="text-sm text-[var(--muted)]">قابل پرداخت</span>
          <span className="heading-display text-xl font-semibold tabular-nums">{formatPrice(total)}</span>
        </div>

        <Link href="/checkout" className="mt-6 block">
          <Button className="w-full" size="lg">
            ادامه تسویه
          </Button>
        </Link>
        <Link
          href="/services"
          className="mt-3 block text-center text-sm text-gold-deep transition hover:underline dark:text-gold-soft"
        >
          همزمان خدمات نصب هم می‌خواهید؟
        </Link>
      </aside>
    </div>
  );
}
