"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Heart, LogIn, LogOut, ShoppingBag, UserPlus } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/ui/page-loader";

const LINKS = [
  { href: "/cart", label: "سبد خرید", hint: "مشاهده و تکمیل سفارش", icon: ShoppingBag },
  { href: "/wishlist", label: "علاقه‌مندی‌ها", hint: "محصولات ذخیره‌شده", icon: Heart },
] as const;

export function AccountView() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  if (!hydrated) return <PageLoader compact />;

  if (!user) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/login"
          className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] transition hover:border-gold/40"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
            <LogIn className="size-5" aria-hidden />
          </span>
          <h2 className="heading-display mt-4 text-xl font-semibold">ورود</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">اگر قبلاً عضو شده‌اید، با موبایل وارد شوید.</p>
        </Link>
        <Link
          href="/register"
          className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] transition hover:border-gold/40"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
            <UserPlus className="size-5" aria-hidden />
          </span>
          <h2 className="heading-display mt-4 text-xl font-semibold">ثبت‌نام</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">حساب جدید بسازید و خرید را از همان‌جا ادامه دهید.</p>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] px-5 py-5 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">حساب شما</p>
          <h2 className="heading-display mt-1 text-xl font-semibold sm:text-2xl">{user.name}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]" dir="ltr">
            {user.phone}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            logout();
            router.push("/login");
          }}
        >
          <LogOut className="size-4" aria-hidden />
          خروج
        </Button>
      </div>
      <ul className="space-y-2">
        {LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-4 rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface)] p-4 transition hover:border-gold/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="block text-xs text-[var(--muted)]">{item.hint}</span>
                </span>
                <ChevronLeft className="size-4 shrink-0 text-[var(--muted)]" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
