"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/hooks/use-hydrated";
import { selectCartCount, useCartStore } from "@/store/cart.store";
import { formatNumber } from "@/lib/format";

const TABS = [
  {
    href: "/",
    label: "خانه",
    icon: Home,
    isActive: (path: string) => path === "/",
  },
  {
    href: "/categories",
    label: "دسته‌ها",
    icon: LayoutGrid,
    isActive: (path: string) => path.startsWith("/categories"),
  },
  {
    href: "/cart",
    label: "سبد",
    icon: ShoppingBag,
    isActive: (path: string) => path === "/cart" || path === "/checkout",
  },
  {
    href: "/account",
    label: "حساب",
    icon: User,
    isActive: (path: string) =>
      path.startsWith("/account") || path === "/login" || path === "/register",
  },
] as const;

export function MobileTabBar() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useCartStore((s) => selectCartCount(s.items));
  const badge = hydrated ? cartCount : 0;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <nav
        aria-label="ناوبری اصلی موبایل"
        className="mobile-tab-dock pointer-events-auto mx-auto max-w-md"
      >
        <ul className="grid grid-cols-4 gap-0.5 p-1.5">
          {TABS.map((tab) => {
            const active = tab.isActive(pathname);
            const Icon = tab.icon;
            const showBadge = tab.href === "/cart" && badge > 0;

            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  className={cn(
                    "mobile-tab-item relative flex flex-col items-center justify-center gap-0.5 rounded-[1.15rem] px-1 py-2 transition-colors duration-150 active:scale-[0.96]",
                    active ? "mobile-tab-item--active" : "text-[var(--muted)]",
                  )}
                >
                  {active ? (
                    <span className="mobile-tab-glow absolute inset-1 rounded-[1rem]" aria-hidden />
                  ) : null}
                  <span className="relative flex size-8 items-center justify-center">
                    <Icon
                      className={cn(
                        "relative z-[1] size-[1.35rem] transition-transform duration-150",
                        active && "scale-105 text-gold-deep dark:text-gold-soft",
                      )}
                      strokeWidth={active ? 2.35 : 1.85}
                      aria-hidden
                    />
                    {showBadge ? (
                      <span className="absolute -top-1 -left-1 z-[2] flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold leading-none text-ink shadow-sm ring-2 ring-[var(--surface)]">
                        {badge > 99 ? "۹۹+" : formatNumber(badge)}
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={cn(
                      "relative z-[1] text-[10px] font-semibold leading-none tracking-tight transition-colors",
                      active ? "text-gold-deep dark:text-gold-soft" : "font-medium opacity-90",
                    )}
                  >
                    {tab.label}
                  </span>
                  {active ? (
                    <span className="relative z-[1] mt-0.5 h-0.5 w-4 rounded-full bg-gold" aria-hidden />
                  ) : (
                    <span className="mt-0.5 h-0.5 w-4 opacity-0" aria-hidden />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}