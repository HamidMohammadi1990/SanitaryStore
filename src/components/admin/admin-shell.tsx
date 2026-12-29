"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { isAdmin, useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { PageLoader } from "@/components/ui/page-loader";
import { LogoutButton } from "@/components/auth/logout-button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { adminPageMeta } from "@/components/admin/admin-nav";
import { cn } from "@/lib/cn";

export function AdminShell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const allowed = hydrated && isAdmin(user);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [navOpen]);

  const meta = adminPageMeta(pathname);

  return (
    <>
      {!hydrated ? (
        <div className="grid min-h-dvh place-items-center bg-[var(--background)]">
          <PageLoader compact />
        </div>
      ) : allowed ? null : (
        <AdminLoginGate />
      )}

      <div
        className={cn(
          "admin-shell flex min-h-dvh bg-[var(--background)]",
          !allowed && "hidden",
        )}
      >
        {allowed && user ? (
          <>
            {navOpen ? (
              <button
                type="button"
                className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px] lg:hidden"
                aria-label="بستن منو"
                onClick={() => setNavOpen(false)}
              />
            ) : null}
            <AdminSidebar user={user} mobileOpen={navOpen} onCloseMobile={() => setNavOpen(false)} />
          </>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[var(--line)] bg-[var(--surface)]/90 px-4 backdrop-blur-md">
            <button
              type="button"
              className="grid size-10 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface-2)] lg:hidden"
              onClick={() => setNavOpen(true)}
              aria-label="منوی مدیریت"
            >
              <Menu className="size-4" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-sm font-semibold sm:text-base">{meta.title}</h1>
              {meta.hint ? <p className="truncate text-xs text-[var(--muted)]">{meta.hint}</p> : null}
            </div>
            <ThemeToggle />
            <LogoutButton className="hidden sm:inline-flex" />
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">{children}</div>
        </div>
      </div>
    </>
  );
}

function AdminLoginGate() {
  return (
    <div className="grid min-h-dvh place-items-center bg-[var(--background)] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase dark:text-gold-soft">
          Admin
        </p>
        <h1 className="heading-display mt-2 text-2xl font-semibold">ورود به پنل مدیریت</h1>
        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">این بخش فقط برای مدیر خورشید است.</p>
        <Link
          href="/login?next=/admin"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-gold px-5 text-sm font-semibold text-ink"
        >
          ورود مدیر
        </Link>
        <Link href="/" className="mt-3 block text-sm text-gold-deep hover:underline dark:text-gold-soft">
          بازگشت به فروشگاه
        </Link>
      </div>
    </div>
  );
}
