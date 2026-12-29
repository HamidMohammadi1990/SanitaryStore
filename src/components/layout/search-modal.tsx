"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { FolderTree, Layers, Package, X } from "lucide-react";
import { AppImage } from "@/components/media/app-image";
import { formatPrice } from "@/lib/format";
import { quickSearch, type QuickSearchItem } from "@/lib/quick-search";
import { SearchQueryInput } from "@/components/layout/search-query-input";
import { SearchModalBodySkeleton } from "@/components/ui/page-skeleton";

export function SearchModal({
  open,
  query,
  onQueryChange,
  onClose,
  onNavigate,
}: {
  open: boolean;
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
  onNavigate?: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const deferredQuery = useDeferredValue(query);
  const isSearching = query.trim() !== deferredQuery.trim();
  const result = useMemo(() => quickSearch(deferredQuery), [deferredQuery]);
  const total =
    result.categories.length + result.subcategories.length + result.products.length;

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
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    const end = el.value.length;
    el.setSelectionRange(end, end);
  }, [open]);

  if (!mounted || !open) return null;

  function go() {
    onClose();
    onNavigate?.();
  }

  return createPortal(
    <div className="fixed inset-0 z-[130] flex items-start justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        className="search-modal-backdrop absolute inset-0 bg-ink/70 backdrop-blur-sm"
        aria-label="بستن جستجو"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
        className="search-modal-panel relative z-10 flex max-h-[min(96dvh,40rem)] w-full max-w-2xl flex-col overflow-hidden rounded-t-[1.5rem] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-hover)] sm:rounded-[1.5rem]"
      >
        <div className="shrink-0 border-b border-[var(--line)] px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 sm:pt-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-gold-deep uppercase dark:text-gold-soft">
                Search
              </p>
              <h2 id="search-modal-title" className="heading-display mt-1 text-xl font-semibold">
                جستجو در خورشید
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-gold hover:text-foreground"
              aria-label="بستن"
            >
              <X className="size-4" />
            </button>
          </div>
          <SearchQueryInput
            inputRef={inputRef}
            value={query}
            onChange={onQueryChange}
            placeholder="دسته، زیردسته یا نام محصول..."
            inputClassName="h-12 rounded-2xl bg-[var(--background)]"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
          {isSearching ? (
            <SearchModalBodySkeleton />
          ) : deferredQuery.trim() && total === 0 ? (
            <p className="px-1 py-10 text-center text-sm leading-7 text-[var(--muted)]">
              نتیجه‌ای برای «{deferredQuery.trim()}» پیدا نشد. واژه دیگری مثل روشویی یا شیر را
              امتحان کنید.
            </p>
          ) : (
            <div className="space-y-6">
              <ResultSection
                title="دسته‌بندی‌ها"
                icon={FolderTree}
                items={result.categories}
                emptyHint={deferredQuery.trim() ? "دسته‌ای مطابق جستجو نیست." : undefined}
                onSelect={go}
              />
              {deferredQuery.trim() ? (
                <ResultSection
                  title="زیردسته‌ها"
                  icon={Layers}
                  items={result.subcategories}
                  emptyHint="زیردسته‌ای مطابق جستجو نیست."
                  onSelect={go}
                />
              ) : null}
              <ResultSection
                title="محصولات"
                icon={Package}
                items={result.products}
                emptyHint={deferredQuery.trim() ? "محصولی مطابق جستجو نیست." : undefined}
                onSelect={go}
                showPrice
              />
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ResultSection({
  title,
  icon: Icon,
  items,
  emptyHint,
  onSelect,
  showPrice,
}: {
  title: string;
  icon: typeof Package;
  items: QuickSearchItem[];
  emptyHint?: string;
  onSelect: () => void;
  showPrice?: boolean;
}) {
  if (!items.length && !emptyHint) return null;

  return (
    <section>
      <p className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold text-[var(--muted)]">
        <Icon className="size-3.5 text-gold-deep dark:text-gold-soft" aria-hidden />
        {title}
        {items.length ? (
          <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[10px]">
            {items.length}
          </span>
        ) : null}
      </p>
      {items.length ? (
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li key={`${item.kind}-${item.id}`}>
              <Link
                href={item.href}
                onClick={onSelect}
                className="flex items-center gap-3 rounded-2xl border border-transparent px-2 py-2 transition hover:border-gold/30 hover:bg-[var(--surface-2)]"
              >
                <AppImage
                  src={item.image}
                  alt={item.title}
                  className="size-14 shrink-0 rounded-xl"
                  sizes="56px"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{item.title}</span>
                  <span className="mt-0.5 block truncate text-xs text-[var(--muted)]">
                    {item.subtitle}
                  </span>
                  {showPrice && item.price != null ? (
                    <span className="mt-1 block text-xs font-semibold text-gold-deep dark:text-gold-soft">
                      {formatPrice(item.price)}
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-1 text-xs text-[var(--muted)]">{emptyHint}</p>
      )}
    </section>
  );
}
