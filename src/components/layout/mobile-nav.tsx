"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Info,
  LayoutGrid,
  LogIn,
  Mail,
  MapPinned,
  Phone,
  Sparkles,
  UserPlus,
  Wrench,
  X,
} from "lucide-react";
import { Logo } from "./logo";
import { SearchBox } from "./search-box";
import { UserProfileCard } from "@/components/auth/user-profile-card";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/cn";

const NAV_ICONS: Record<string, typeof LayoutGrid> = {
  "/products": Sparkles,
  "/categories": LayoutGrid,
  "/brands": Building2,
  "/services": Wrench,
  "/blog": BookOpen,
  "/branches": MapPinned,
  "/about": Info,
};

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] lg:hidden" role="presentation">
      <button
        type="button"
        aria-label="بستن منو"
        className="mobile-nav-backdrop absolute inset-0 bg-ink/55 backdrop-blur-md"
        onClick={onClose}
      />
      <nav
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        className="mobile-nav-panel absolute top-0 bottom-0 right-0 flex w-[min(100%,21.5rem)] flex-col overflow-hidden rounded-s-[1.75rem] border-s border-[var(--line)] bg-[var(--background)] shadow-[-12px_0_48px_-16px_rgba(22,19,16,0.35)]"
      >
        <div className="relative shrink-0 border-b border-[var(--line)] px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-gold/12 via-gold/5 to-transparent"
            aria-hidden
          />
          <div className="relative flex items-center justify-between gap-3">
            <Logo compact />
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)]/80 backdrop-blur-sm transition hover:border-gold/40"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-4">
          <SearchBox className="mb-5 shrink-0" onNavigate={onClose} />

          <p className="mobile-nav-section-label mb-2 px-1">منوی اصلی</p>
          <ul className="space-y-1.5">
            {NAV_LINKS.map((link) => {
              const Icon = NAV_ICONS[link.href] ?? LayoutGrid;
              const active = isNavActive(pathname, link.href);
              return (
                <li key={link.href} className="mobile-nav-item">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl border px-3 py-3 transition",
                      active
                        ? "mobile-nav-link--active border-gold/35 bg-gold/10"
                        : "border-transparent bg-[var(--surface)]/60 hover:border-[var(--line)] hover:bg-[var(--surface-2)]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl transition",
                        active
                          ? "bg-gold text-ink shadow-[0_6px_16px_-8px_rgba(196,163,90,0.65)]"
                          : "bg-[var(--surface-2)] text-gold-deep group-hover:bg-gold/15 dark:text-gold-soft",
                      )}
                    >
                      <Icon className="size-[1.125rem]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium">{link.label}</span>
                    <ArrowLeft
                      className={cn(
                        "size-4 shrink-0 transition group-hover:-translate-x-0.5",
                        active ? "text-gold-deep dark:text-gold-soft" : "text-[var(--muted)]",
                      )}
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mobile-nav-section-label mb-2 mt-6 px-1">حساب کاربری</p>
          {hydrated && user ? (
            <>
              <UserProfileCard user={user} compact className="mb-2" />
              <Link
                href="/account"
                onClick={onClose}
                className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-3 py-3 transition hover:border-gold/35"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
                  <LogIn className="size-[1.125rem]" aria-hidden />
                </span>
                <span className="text-sm font-medium">مدیریت حساب</span>
              </Link>
              <LogoutButton
                variant="nav"
                onAfterLogout={onClose}
                className="mt-2 flex w-full items-center gap-3 rounded-2xl border border-dashed border-[var(--line)] px-3 py-3 text-sm font-medium text-[var(--muted)] transition hover:border-gold/35"
              >
                خروج از حساب
              </LogoutButton>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={onClose}
                className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-3 py-3 transition hover:border-gold/35"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
                  <LogIn className="size-[1.125rem]" aria-hidden />
                </span>
                <span className="text-sm font-medium">ورود</span>
              </Link>
              <Link
                href="/register"
                onClick={onClose}
                className="mt-2 flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-3 py-3 transition hover:border-gold/35"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
                  <UserPlus className="size-[1.125rem]" aria-hidden />
                </span>
                <span className="text-sm font-medium">ثبت‌نام</span>
              </Link>
            </>
          )}

          <p className="mobile-nav-section-label mb-2 mt-6 px-1">تماس و پشتیبانی</p>
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-linear-to-br from-gold/18 via-gold/8 to-transparent px-4 py-3.5 transition active:scale-[0.99]"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold text-ink shadow-[0_8px_20px_-10px_rgba(196,163,90,0.8)]">
              <Phone className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-[var(--muted)]">تماس مستقیم</span>
              <span className="mt-0.5 block text-sm font-semibold tracking-wide">{SITE.phone}</span>
            </span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-2 flex items-center gap-3 rounded-2xl border border-[var(--line)] px-4 py-3.5 transition active:scale-[0.99]"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)]">
              <Mail className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-[var(--muted)]">ایمیل</span>
              <span className="mt-0.5 block text-sm font-semibold tracking-wide">{SITE.email}</span>
            </span>
          </a>
          <p className="mt-3 px-1 text-center text-[11px] leading-5 text-[var(--muted)]">{SITE.hours}</p>
        </div>
      </nav>
    </div>,
    document.body,
  );
}