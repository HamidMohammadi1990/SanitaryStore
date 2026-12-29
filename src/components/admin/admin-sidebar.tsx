"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, PanelLeftOpen, PanelRightOpen, Store, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { formatMobileDisplay } from "@/lib/phone";
import { profileInitials } from "@/lib/auth-labels";
import { cn } from "@/lib/cn";
import {
  ADMIN_NAV,
  adminGroupActive,
  adminLeafActive,
  type AdminNavGroup,
} from "@/components/admin/admin-nav";

const COLLAPSE_KEY = "khorshid-admin-nav-collapsed";

type UserChip = { name: string; phone: string };

export function AdminSidebar({
  user,
  mobileOpen,
  onCloseMobile,
}: {
  user: UserChip;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [flyoutId, setFlyoutId] = useState<string | null>(null);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    setFlyoutId(null);
  }, [pathname, collapsed]);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  function toggleGroup(id: string) {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <aside
      className={cn(
        "relative z-50 flex shrink-0 flex-col border-l border-[var(--line)] bg-[var(--surface)] text-foreground shadow-[var(--shadow-soft)] transition-[width,background-color,border-color,color] duration-300 ease-out max-lg:fixed max-lg:inset-y-0 max-lg:right-0 max-lg:z-50",
        collapsed ? "lg:w-[4.75rem]" : "lg:w-[16.75rem]",
        "w-[16.75rem]",
        !mobileOpen && "max-lg:hidden",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-[var(--line)] px-3",
          collapsed ? "justify-between lg:justify-center" : "justify-between gap-2",
        )}
      >
        <Logo compact className={cn(collapsed && "lg:[&>span:last-child]:hidden")} />
        <button
          type="button"
          className="grid size-9 place-items-center rounded-xl text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-foreground lg:hidden"
          onClick={onCloseMobile}
          aria-label="بستن منو"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className={cn("px-3 pt-4 pb-2", collapsed && "lg:hidden")}>
        <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase dark:text-gold-soft">
          پنل مدیریت
        </p>
      </div>

      <nav
        className={cn(
          "flex-1 space-y-1 px-2 pb-4",
          collapsed ? "overflow-visible" : "overflow-y-auto overflow-x-hidden",
        )}
      >
        {ADMIN_NAV.map((group) => (
          <NavGroup
            key={group.id}
            group={group}
            pathname={pathname}
            collapsed={collapsed}
            open={openIds.includes(group.id)}
            flyout={flyoutId === group.id}
            onToggle={() => toggleGroup(group.id)}
            onFlyout={() => setFlyoutId(group.id)}
            onCloseFlyout={() => setFlyoutId(null)}
          />
        ))}
      </nav>

      <div className="mt-auto border-t border-[var(--line)] p-2.5">
        <div
          className={cn(
            "mb-2 flex items-center gap-2.5 rounded-2xl bg-[var(--surface-2)] px-2 py-2",
            collapsed && "lg:justify-center lg:px-0",
          )}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gold/20 text-xs font-bold text-gold-deep dark:text-gold-soft">
            {profileInitials(user.name)}
          </span>
          <div className={cn("min-w-0", collapsed && "lg:hidden")}>
            <p className="truncate text-xs font-medium">{user.name}</p>
            <p className="truncate text-[11px] text-[var(--muted)]" dir="ltr">
              {formatMobileDisplay(user.phone)}
            </p>
          </div>
        </div>
        <Link
          href="/"
          title="مشاهده فروشگاه"
          className={cn(
            "flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-foreground",
            collapsed && "lg:justify-center lg:px-0",
          )}
        >
          <Store className="size-3.5 shrink-0" aria-hidden />
          <span className={cn(collapsed && "lg:hidden")}>مشاهده فروشگاه</span>
        </Link>
      </div>

      <button
        type="button"
        onClick={toggleCollapsed}
        className="absolute top-[4.6rem] -left-3 z-10 hidden size-7 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] shadow-sm transition hover:border-gold/50 hover:text-gold-deep lg:grid dark:hover:text-gold-soft"
        aria-label={collapsed ? "باز کردن منو" : "بستن منو"}
      >
        {collapsed ? <PanelLeftOpen className="size-3.5" /> : <PanelRightOpen className="size-3.5" />}
      </button>
    </aside>
  );
}

function NavGroup({
  group,
  pathname,
  collapsed,
  open,
  flyout,
  onToggle,
  onFlyout,
  onCloseFlyout,
}: {
  group: AdminNavGroup;
  pathname: string;
  collapsed: boolean;
  open: boolean;
  flyout: boolean;
  onToggle: () => void;
  onFlyout: () => void;
  onCloseFlyout: () => void;
}) {
  const Icon = group.icon;
  const active = adminGroupActive(pathname, group);
  const hasChildren = Boolean(group.children?.length);
  const expanded = open;

  if (!hasChildren && group.href) {
    return (
      <Link
        href={group.href}
        title={group.label}
        className={navItemClass(active, collapsed)}
      >
        <span className={iconWrapClass(active)}>
          <Icon className="size-4" aria-hidden />
        </span>
        <span className={cn("truncate", collapsed && "lg:hidden")}>{group.label}</span>
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        if (collapsed) onFlyout();
      }}
      onMouseLeave={() => {
        if (collapsed) onCloseFlyout();
      }}
    >
      <button
        type="button"
        title={group.label}
        onClick={collapsed ? onFlyout : onToggle}
        className={cn(navItemClass(active && !expanded, collapsed), "w-full")}
      >
        <span className={iconWrapClass(active)}>
          <Icon className="size-4" aria-hidden />
        </span>
        <span className={cn("min-w-0 flex-1 truncate text-start", collapsed && "lg:hidden")}>
          {group.label}
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 text-[var(--muted)] transition",
            collapsed && "lg:hidden",
            expanded && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {!collapsed && expanded ? (
        <div className="relative ms-5 mt-0.5 space-y-0.5 border-s border-[var(--line)] ps-2">
          {group.children?.map((child) => {
            const ChildIcon = child.icon;
            const childActive = adminLeafActive(pathname, child);
            return (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[13px] transition",
                  childActive
                    ? "bg-gold/20 font-semibold text-gold-deep dark:text-gold-soft"
                    : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-foreground",
                )}
              >
                {ChildIcon ? <ChildIcon className="size-3.5 shrink-0 opacity-70" aria-hidden /> : null}
                {child.label}
              </Link>
            );
          })}
        </div>
      ) : null}

      {collapsed && flyout ? (
        <div className="absolute top-0 start-full z-[60] ms-2 hidden w-52 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-hover)] lg:block">
          <p className="px-2 pb-1.5 text-[11px] font-semibold text-[var(--muted)]">{group.label}</p>
          {group.children?.map((child) => {
            const childActive = adminLeafActive(pathname, child);
            return (
              <Link
                key={child.href}
                href={child.href}
                onClick={onCloseFlyout}
                className={cn(
                  "block rounded-xl px-2.5 py-2 text-sm transition",
                  childActive
                    ? "bg-gold/20 font-semibold text-gold-deep dark:text-gold-soft"
                    : "hover:bg-[var(--surface-2)]",
                )}
              >
                {child.label}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function navItemClass(active: boolean, collapsed: boolean) {
  return cn(
    "flex items-center gap-2.5 rounded-xl px-2 py-2 text-sm transition",
    collapsed && "lg:justify-center lg:px-1",
    active
      ? "bg-gold/20 font-semibold text-gold-deep dark:text-gold-soft"
      : "text-foreground/80 hover:bg-[var(--surface-2)]",
  );
}

function iconWrapClass(active: boolean) {
  return cn(
    "grid size-8 shrink-0 place-items-center rounded-lg",
    active ? "bg-gold text-ink" : "bg-[var(--surface-2)] text-[var(--muted)]",
  );
}
