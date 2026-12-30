"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Info,
  LayoutGrid,
  LogIn,
  LogOut,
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
import { MobileNavAccountCard } from "@/components/layout/mobile-nav-account-card";
import { Button } from "@/components/ui/button";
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
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  useEffect(() => {
    if (!open) setLogoutConfirm(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (logoutConfirm) {
        setLogoutConfirm(false);
        return;
      }
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, logoutConfirm]);

  function confirmLogout() {
    logout();
    setLogoutConfirm(false);
    onClose();
    router.push("/login");
  }

  return createPortal(
    <div
      className={cn("mobile-nav-root fixed inset-0 z-[70] overflow-hidden overscroll-none lg:hidden", open && "is-open")}
      role="presentation"
      inert={!open}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="بستن منو"
        tabIndex={open ? 0 : -1}
        className="mobile-nav-backdrop absolute inset-0 bg-ink/62"
        onClick={onClose}
      />
      <nav
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        aria-hidden={!open}
        className="mobile-nav-panel absolute top-0 bottom-0 right-0 flex w-[min(100vw,21.5rem)] max-w-full flex-col overflow-hidden rounded-s-[1.75rem] border-s border-[var(--line)] bg-[var(--background)] shadow-[-12px_0_48px_-16px_rgba(22,19,16,0.35)]"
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
              className="grid size-10 touch-manipulation place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)]/80 transition active:scale-[0.96] hover:border-gold/40"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4">
          <SearchBox className="mb-5 shrink-0" onNavigate={onClose} />

          <p className="mobile-nav-section-label mb-2 px-1">منوی اصلی</p>
          <ul className="space-y-1.5">
            {NAV_LINKS.map((link) => {
              const Icon = NAV_ICONS[link.href] ?? LayoutGrid;
              const active = isNavActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    tabIndex={open ? undefined : -1}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl border px-3 py-3",
                      active
                        ? "mobile-nav-link--active border-gold/35 bg-gold/10"
                        : "border-transparent bg-[var(--surface)]/60 hover:border-[var(--line)] hover:bg-[var(--surface-2)]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl transition-colors",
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
                        "size-4 shrink-0 transition-transform group-hover:-translate-x-0.5",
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
              <MobileNavAccountCard user={user} />
              <Link
                href="/account"
                onClick={onClose}
                tabIndex={open ? undefined : -1}
                className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-3 py-3.5 transition-colors hover:border-gold/35"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
                  <LogIn className="size-[1.125rem]" aria-hidden />
                </span>
                <span className="text-sm font-medium">مدیریت حساب</span>
              </Link>
              <button
                type="button"
                onClick={() => setLogoutConfirm(true)}
                tabIndex={open ? 0 : -1}
                className="mt-2 flex w-full items-center gap-3 rounded-2xl border border-dashed border-[var(--line)] px-3 py-3.5 text-sm font-medium text-[var(--muted)] transition-colors hover:border-gold/35"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                  <LogOut className="size-[1.125rem]" aria-hidden />
                </span>
                خروج از حساب
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={onClose}
                tabIndex={open ? undefined : -1}
                className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-3 py-3 transition-colors hover:border-gold/35"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
                  <LogIn className="size-[1.125rem]" aria-hidden />
                </span>
                <span className="text-sm font-medium">ورود</span>
              </Link>
              <Link
                href="/register"
                onClick={onClose}
                tabIndex={open ? undefined : -1}
                className="mt-2 flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-3 py-3 transition-colors hover:border-gold/35"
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
            tabIndex={open ? 0 : -1}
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
            tabIndex={open ? 0 : -1}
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

      {logoutConfirm ? (
        <div className="absolute inset-0 z-[80] flex items-center justify-center p-4" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-ink/80"
            aria-label="بستن"
            onClick={() => setLogoutConfirm(false)}
          />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="mobile-logout-title"
            aria-describedby="mobile-logout-desc"
            className="relative w-full max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-hover)]"
          >
            <h2 id="mobile-logout-title" className="heading-display text-lg font-semibold">
              خروج از حساب
            </h2>
            <p id="mobile-logout-desc" className="mt-2 text-sm leading-7 text-[var(--muted)]">
              از حساب کاربری خارج می‌شوید؟ برای ورود دوباره باید شماره موبایل و رمز عبور را وارد کنید.
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2">
              <Button type="button" variant="outline" className="w-full" onClick={() => setLogoutConfirm(false)}>
                ماندن در حساب
              </Button>
              <Button type="button" className="w-full" onClick={confirmLogout}>
                خروج از حساب
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>,
    document.body,
  );
}