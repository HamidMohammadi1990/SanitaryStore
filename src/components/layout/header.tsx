"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { SearchBox } from "./search-box";
import { CartLink } from "./cart-link";
import { AccountLink } from "./account-link";
import { NAV_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import type { Category } from "@/models";

const CategoryMegaMenu = dynamic(
  () =>
    import("@/components/layout/category-mega-menu").then((mod) => ({
      default: mod.CategoryMegaMenu,
    })),
  { ssr: false },
);

interface HeaderProps {
  tree: (Category & { children: Category[] })[];
}

export function Header({ tree }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [mobileNavMounted, setMobileNavMounted] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches,
  );
  const [mega, setMega] = useState(false);
  const megaCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 1023px)");
    const sync = () => setMobileNavMounted(isMobile.matches);
    sync();
    isMobile.addEventListener("change", sync);
    return () => isMobile.removeEventListener("change", sync);
  }, []);

  function openMega() {
    if (megaCloseTimer.current) {
      clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
    setMega(true);
  }

  function scheduleCloseMega() {
    if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = setTimeout(() => setMega(false), 120);
  }

  const navItemClass =
    "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors hover:bg-[var(--surface-2)] hover:text-gold-deep dark:hover:text-gold-soft";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--background)]/96 supports-[backdrop-filter]:bg-[var(--background)]/90">
      <div className="relative">
        <Container className="flex h-[4.25rem] min-w-0 items-center gap-2 sm:gap-4 lg:h-20">
          <button
            type="button"
            className="grid size-10 touch-manipulation place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] active:scale-[0.97] lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="منو"
            aria-expanded={open}
          >
            <Menu className="size-4" />
          </button>
          <Logo />
          <nav className="mx-auto hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) =>
              link.href === "/categories" ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <button
                    type="button"
                    className={cn(
                      navItemClass,
                      mega && "bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft",
                    )}
                    aria-expanded={mega}
                    aria-haspopup="menu"
                    onClick={openMega}
                    onFocus={openMega}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 opacity-55 transition-transform duration-200",
                        mega && "rotate-180 opacity-80",
                      )}
                      aria-hidden
                    />
                  </button>
                </div>
              ) : (
                <Link key={link.href} href={link.href} className={navItemClass}>
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <div className="ms-auto flex min-w-0 shrink items-center gap-1.5 sm:gap-2">
            <SearchBox variant="icon" />
            <ThemeToggle />            
            <CartLink />
            <AccountLink />
          </div>
        </Container>

        {mega ? (
          <div
            className="pointer-events-none absolute inset-x-0 top-full z-[60] hidden justify-center px-4 pt-2 sm:px-6 lg:flex lg:px-8"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <div className="pointer-events-auto">
              <CategoryMegaMenu tree={tree} onClose={() => setMega(false)} />
            </div>
          </div>
        ) : null}
      </div>

      {mobileNavMounted ? <MobileNav open={open} onClose={() => setOpen(false)} /> : null}
    </header>
  );
}