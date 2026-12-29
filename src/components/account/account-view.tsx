"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ChevronLeft,
  Heart,
  Headphones,
  LayoutDashboard,
  LogIn,
  MapPinned,
  Phone,
  ShoppingBag,
  Sparkles,
  UserPlus,
  Wrench,
} from "lucide-react";
import { isAdmin, useAuthStore } from "@/store/auth.store";
import { LogoutButton } from "@/components/auth/logout-button";
import { selectCartCount, selectCartTotal, useCartStore } from "@/store/cart.store";
import { useWishlistStore } from "@/store/wishlist.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { PageLoader } from "@/components/ui/page-loader";
import { authRoleLabel, profileInitials } from "@/lib/auth-labels";
import { formatMobileDisplay } from "@/lib/phone";
import { formatNumber, formatPrice } from "@/lib/format";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function AccountView() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const cartItems = useCartStore((state) => state.items);
  const wishlistIds = useWishlistStore((state) => state.ids);

  if (!hydrated) return <PageLoader compact />;

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="soft-card p-6 text-center sm:p-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase dark:text-gold-soft">
            Welcome
          </p>
          <h2 className="heading-display mt-2 text-2xl font-semibold">وارد حساب شوید</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[var(--muted)]">
            با ورود، سبد خرید، علاقه‌مندی و نظرات‌تان روی همین دستگاه ذخیره می‌ماند.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/login?next=/account"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold text-sm font-semibold text-ink transition hover:bg-gold-soft"
            >
              <LogIn className="size-4" aria-hidden />
              ورود
            </Link>
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--line)] text-sm font-medium transition hover:border-gold/45"
            >
              <UserPlus className="size-4" aria-hidden />
              ثبت‌نام
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const cartCount = selectCartCount(cartItems);
  const cartTotal = selectCartTotal(cartItems);
  const wishCount = wishlistIds.length;
  const admin = isAdmin(user);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(16rem,0.85fr)] lg:items-start">
      <div className="space-y-6">
        <section className="relative overflow-hidden rounded-[1.6rem] border border-gold/25 bg-linear-to-br from-gold/16 via-[var(--surface)] to-[var(--surface)] p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gold text-2xl font-bold text-ink shadow-[0_10px_24px_-10px_rgba(196,163,90,0.7)]">
              {profileInitials(user.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-[var(--muted)]">سلام، خوش آمدید</p>
              <h2 className="heading-display mt-1 text-2xl font-semibold leading-8">{user.name}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
                  {authRoleLabel(user.role)}
                </span>
                <span className="text-[var(--muted)]" dir="ltr">
                  {formatMobileDisplay(user.phone)}
                </span>
              </div>
            </div>
            <LogoutButton className="shrink-0 self-start" />
          </div>
        </section>

        <section>
          <h3 className="mb-3 px-1 text-sm font-semibold">خلاصه خرید</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <StatCard
              label="سبد خرید"
              value={formatNumber(cartCount)}
              hint={cartCount ? formatPrice(cartTotal) : "خالی"}
              href="/cart"
            />
            {/* <StatCard
              label="علاقه‌مندی"
              value={formatNumber(wishCount)}
              hint={wishCount ? "محصول ذخیره‌شده" : "هنوز چیزی نیست"}
              href="/wishlist"
            /> */}
            <StatCard
              label="تسویه"
              value={cartCount ? "آماده" : "—"}
              hint={cartCount ? "ادامه ثبت سفارش" : "ابتدا کالا اضافه کنید"}
              href={cartCount ? "/checkout" : "/products"}
              className="col-span-2 sm:col-span-1"
            />
          </div>
        </section>

        <section>
          <h3 className="mb-3 px-1 text-sm font-semibold">میان‌برها</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {admin ? (
              <ActionCard
                href="/admin"
                icon={LayoutDashboard}
                title="پنل مدیریت"
                hint="آمار کاتالوگ و محتوای نمایشی"
                accent
              />
            ) : null}
            <ActionCard href="/cart" icon={ShoppingBag} title="سبد خرید" hint="بررسی کالاها و ادامه تسویه" />
            {/* <ActionCard href="/wishlist" icon={Heart} title="علاقه‌مندی‌ها" hint="محصولاتی که ذخیره کرده‌اید" /> */}
            <ActionCard href="/products" icon={Sparkles} title="فروشگاه" hint="ادامه خرید از کاتالوگ خورشید" />
            <ActionCard href="/services" icon={Wrench} title="خدمات نصب" hint="ثبت درخواست نصاب برای خریدتان" />
          </div>
        </section>
      </div>

      <aside className="space-y-4">
        <div className="soft-card p-5">
          <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">پروفایل</p>
          <dl className="mt-4 space-y-3 text-sm">
            <ProfileRow label="نام" value={user.name} />
            <ProfileRow label="موبایل" value={formatMobileDisplay(user.phone)} ltr />
            <ProfileRow label="نقش" value={authRoleLabel(user.role)} />
            <ProfileRow label="وضعیت" value="وارد شده" />
          </dl>
        </div>

        <div className="soft-card space-y-3 p-5">
          <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">پشتیبانی</p>
          <p className="text-sm leading-7 text-[var(--muted)]">{SITE.hours}</p>
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-gold/8 px-3 py-3 transition hover:border-gold/45"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-gold text-ink">
              <Phone className="size-4" aria-hidden />
            </span>
            <span>
              <span className="block text-xs text-[var(--muted)]">تماس</span>
              <span className="text-sm font-semibold" dir="ltr">
                {SITE.phone}
              </span>
            </span>
          </a>
          <Link
            href="/contact"
            className="flex items-center gap-3 rounded-2xl border border-[var(--line)] px-3 py-3 transition hover:border-gold/40"
          >
            <Headphones className="size-4 text-gold-deep dark:text-gold-soft" aria-hidden />
            <span className="text-sm font-medium">تماس با ما</span>
            <ChevronLeft className="ms-auto size-4 text-[var(--muted)]" aria-hidden />
          </Link>
          <Link
            href="/branches"
            className="flex items-center gap-3 rounded-2xl border border-[var(--line)] px-3 py-3 transition hover:border-gold/40"
          >
            <MapPinned className="size-4 text-gold-deep dark:text-gold-soft" aria-hidden />
            <span className="text-sm font-medium">شعب خورشید</span>
            <ChevronLeft className="ms-auto size-4 text-[var(--muted)]" aria-hidden />
          </Link>
        </div>
      </aside>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
  href,
  className,
}: {
  label: string;
  value: string;
  hint: string;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "soft-card block p-4 transition hover:border-gold/40",
        className,
      )}
    >
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">{hint}</p>
    </Link>
  );
}

function ActionCard({
  href,
  icon: Icon,
  title,
  hint,
  accent,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  hint: string;
  accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-start gap-3 rounded-[1.25rem] border p-4 transition",
        accent
          ? "border-gold/35 bg-gold/10 hover:border-gold/55"
          : "border-[var(--line)] bg-[var(--surface)] hover:border-gold/40",
      )}
    >
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl",
          accent ? "bg-gold text-ink" : "bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft",
        )}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-0.5 block text-xs leading-5 text-[var(--muted)]">{hint}</span>
      </span>
      <ChevronLeft className="mt-1 size-4 shrink-0 text-[var(--muted)]" aria-hidden />
    </Link>
  );
}

function ProfileRow({
  label,
  value,
  ltr,
}: {
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] pb-3 last:border-0 last:pb-0">
      <dt className="text-[var(--muted)]">{label}</dt>
      <dd className="text-end font-medium" dir={ltr ? "ltr" : undefined}>
        {value}
      </dd>
    </div>
  );
}