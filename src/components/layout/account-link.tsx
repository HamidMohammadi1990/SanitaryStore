"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  ShoppingBag,
  User,
  UserRound,
} from "lucide-react";
import { isAdmin, useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { LogoutButton } from "@/components/auth/logout-button";
import { formatMobileDisplay } from "@/lib/phone";
import { profileInitials } from "@/lib/auth-labels";
import { cn } from "@/lib/cn";

const MENU_ITEMS = [
  { href: "/account", label: "حساب کاربری", icon: UserRound },
  { href: "/cart", label: "سفارشات", icon: ShoppingBag },
  { href: "/wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
] as const;

export function AccountLink() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-confirm-dialog]")) return;
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!hydrated || !user) {
    return (
      <Link
        href="/login"
        className="relative grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:border-gold"
        aria-label="ورود"
      >
        <User className="size-4" />
      </Link>
    );
  }

  const admin = isAdmin(user);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center gap-2 rounded-2xl border bg-[var(--surface-2)] transition-colors",
          "xl:size-auto xl:max-w-[11rem] xl:justify-start xl:py-1.5 xl:ps-1.5 xl:pe-2.5",
          open ? "border-gold/55" : "border-[var(--line)] hover:border-gold",
        )}
        aria-label="منوی حساب"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-gold/15 text-xs font-bold text-gold-deep dark:text-gold-soft">
          {profileInitials(user.name)}
        </span>
        <span className="hidden min-w-0 truncate text-xs font-medium xl:inline">{user.name}</span>
        <ChevronDown
          className={cn(
            "hidden size-3.5 shrink-0 text-[var(--muted)] transition-transform xl:block",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      <div
        id={menuId}
        role="menu"
        hidden={!open}
        className={cn(
          "absolute top-[calc(100%+0.5rem)] end-0 z-[80] w-[16.5rem] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] py-2 shadow-[var(--shadow-hover)]",
          !open && "hidden",
        )}
      >
          <div className="border-b border-[var(--line)] px-3 pb-3 pt-1">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="mt-0.5 text-xs text-[var(--muted)]" dir="ltr">
              {formatMobileDisplay(user.phone)}
            </p>
          </div>
          <ul className="p-1.5">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition hover:bg-[var(--surface-2)]"
                  >
                    <Icon className="size-4 text-gold-deep dark:text-gold-soft" aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {admin ? (
              <li>
                <Link
                  href="/admin"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition hover:bg-gold/10"
                >
                  <LayoutDashboard className="size-4 text-gold-deep dark:text-gold-soft" aria-hidden />
                  پنل مدیریت
                </Link>
              </li>
            ) : null}
          </ul>
          <div className="border-t border-[var(--line)] p-1.5">
            <LogoutButton
              variant="nav"
              onOpenConfirm={() => setOpen(false)}
              onAfterLogout={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-foreground"
            >
              <LogOut className="size-4" aria-hidden />
              خروج از حساب
            </LogoutButton>
          </div>
        </div>
    </div>
  );
}