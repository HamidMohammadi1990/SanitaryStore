"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore, selectCartTotal } from "@/store/cart.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { formatPrice } from "@/lib/format";
import { CheckoutPageSkeleton } from "@/components/ui/page-skeleton";

export function CheckoutView() {
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const total = selectCartTotal(items);
  const clear = useCartStore((state) => state.clear);
  const [done, setDone] = useState(false);

  if (!hydrated) return <CheckoutPageSkeleton />;

  if (!items.length && !done) {
    return (
      <EmptyState
        title="سبدی برای تسویه نیست"
        action={
          <Link href="/products">
            <Button>بازگشت به فروشگاه</Button>
          </Link>
        }
      />
    );
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-6 py-16 text-center">
        <p className="text-xs tracking-[0.3em] text-gold-deep uppercase">Khorshid</p>
        <h2 className="mt-3 font-display text-4xl">سفارش شما ثبت شد</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--muted)]">
          این نسخه نمایشی است. در نسخه نهایی، پرداخت و پیگیری سفارش به درگاه و پنل متصل می‌شود.
        </p>
        <Link href="/products" className="mt-6 inline-block">
          <Button>ادامه خرید</Button>
        </Link>
      </div>
    );
  }

  return (
    <form
      className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
      onSubmit={(event) => {
        event.preventDefault();
        clear();
        setDone(true);
      }}
    >
      <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <h2 className="font-display text-2xl">اطلاعات تحویل</h2>
        <div>
          <Label htmlFor="name">نام و نام خانوادگی</Label>
          <Input id="name" required />
        </div>
        <div>
          <Label htmlFor="phone">موبایل</Label>
          <Input id="phone" required placeholder="0912..." />
        </div>
        <div>
          <Label htmlFor="city">شهر</Label>
          <Input id="city" required defaultValue="تهران" />
        </div>
        <div>
          <Label htmlFor="address">آدرس</Label>
          <Textarea id="address" required />
        </div>
      </div>
      <aside className="h-fit rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <p className="text-sm text-[var(--muted)]">{items.length} قلم</p>
        <p className="mt-2 text-2xl font-semibold">{formatPrice(total)}</p>
        <Button type="submit" className="mt-6 w-full" size="lg">
          ثبت سفارش نمایشی
        </Button>
      </aside>
    </form>
  );
}
