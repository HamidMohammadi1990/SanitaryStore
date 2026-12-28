"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import type { BlogFacets } from "@/services/blog.service";
import type { BlogSort } from "@/services/blog.service";
import { cn } from "@/lib/cn";
import { BlogSortPicker } from "@/components/blog/blog-sort-picker";
import { BlogCategoryTree } from "@/components/blog/blog-category-tree";

function activeFilterCountFromParams(params: { get: (key: string) => string | null }): number {
  let n = 0;
  if (params.get("category")) n += 1;
  if (params.get("tag")) n += 1;
  if (params.get("q")) n += 1;
  if (params.get("sort")) n += 1;
  return n;
}

export function useActiveBlogFilterCount(): number {
  const params = useSearchParams();
  return activeFilterCountFromParams(params);
}

/** دسکتاپ: سایدبار ثابت */
export function BlogFilters({ facets }: { facets: BlogFacets }) {
  return (
    <aside className="soft-card hidden space-y-6 p-4 sm:p-5 lg:block">
      <BlogFiltersPanel facets={facets} variant="sidebar" />
    </aside>
  );
}

export function BlogFiltersPanel({
  facets,
  variant,
}: {
  facets: BlogFacets;
  variant: "sidebar" | "sheet";
}) {
  const router = useRouter();
  const params = useSearchParams();
  const activeCategory = params.get("category") ?? "";
  const activeTag = params.get("tag") ?? "";

  const [q, setQ] = useState(params.get("q") ?? "");

  function push(next: URLSearchParams) {
    next.delete("priceMin");
    next.delete("priceMax");
    next.delete("page");
    const s = next.toString();
    router.push(s ? `/blog?${s}` : "/blog");
  }

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    push(next);
  }

  function onSearch(event: FormEvent) {
    event.preventDefault();
    update("q", q.trim());
  }

  function clearAll() {
    setQ("");
    router.push("/blog");
  }

  const hasFilters = activeFilterCountFromParams(params) > 0;

  return (
    <div className={cn("space-y-6", variant === "sheet" && "space-y-5 pb-2")}>
      {variant === "sidebar" ? (
        <div>
          <p className="text-sm font-semibold text-foreground">فیلتر مطالب</p>
          <p className="mt-1 text-xs text-[var(--muted)]">دسته، برچسب و جستجو</p>
        </div>
      ) : null}

      <form onSubmit={onSearch}>
        <FilterSection title="جستجو" compact={variant === "sheet"}>
          <div className="flex flex-col gap-3">
            <label className="relative block">
              <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="عنوان، خلاصه، برچسب…"
                className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] pr-10 pl-3 text-sm outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </label>
            <button
              type="submit"
              className="h-11 w-full shrink-0 rounded-xl bg-gold text-sm font-medium text-ink transition hover:bg-gold-soft"
            >
              جستجو
            </button>
          </div>
        </FilterSection>
      </form>

      <FilterSection title="مرتب‌سازی" compact={variant === "sheet"}>
        <BlogSortPicker
          value={(params.get("sort") as BlogSort) || "newest"}
          onChange={(sort) => update("sort", sort === "newest" ? "" : sort)}
        />
      </FilterSection>

      <FilterSection title="دسته‌بندی" compact={variant === "sheet"}>
        <BlogCategoryTree
          facets={facets}
          activeSlug={activeCategory}
          totalCount={facets.categories.reduce((sum, c) => sum + c.count, 0)}
          onSelect={(slug) => update("category", activeCategory === slug ? "" : slug)}
        />
      </FilterSection>

      {facets.tags.length ? (
        <FilterSection title="برچسب‌ها" compact={variant === "sheet"}>
          <div className="flex flex-wrap gap-2">
            {facets.tags.map((tag) => (
              <button
                key={tag.name}
                type="button"
                onClick={() => update("tag", activeTag === tag.name ? "" : tag.name)}
                className={cn(
                  "rounded-full border px-2.5 py-1.5 text-xs transition-colors",
                  activeTag === tag.name
                    ? "border-gold bg-gold/15 text-gold-deep dark:text-gold-soft"
                    : "border-[var(--line)] hover:border-gold",
                )}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </FilterSection>
      ) : null}

      {hasFilters ? (
        <button
          type="button"
          onClick={clearAll}
          className={cn(
            "text-sm text-gold-deep hover:underline",
            variant === "sheet" ? "w-full rounded-xl border border-dashed border-[var(--line)] py-2.5" : "w-full",
          )}
        >
          پاک کردن فیلترها
        </button>
      ) : null}
    </div>
  );
}

function FilterSection({
  title,
  children,
  compact,
}: {
  title: string;
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <section
      className={cn(
        "border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0",
        compact && "pt-3.5 first:pt-0",
      )}
    >
      <p className="mb-3 text-xs font-medium text-[var(--muted)]">{title}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}
