"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import type { Brand, Finish, SortKey } from "@/models";
import type { ProductFacets } from "@/services/product.service";
import { FINISH_LABELS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import { PriceRangeSlider } from "@/components/ui/price-range-slider";
import { ProductSortPicker } from "@/components/product/product-sort-picker";
import { ProductCategoryTree, type ProductCategoryTreeNode } from "@/components/product/product-category-tree";

const MILLION = 1_000_000;

function activeFilterCount(params: { get: (k: string) => string | null }): number {
  let n = 0;
  if (params.get("category") || params.get("subcategory")) n += 1;
  if (params.get("brand")) n += 1;
  if (params.get("finish")) n += 1;
  if (params.get("q")) n += 1;
  if (params.get("sort") && params.get("sort") !== "newest") n += 1;
  if (params.get("priceMin") || params.get("priceMax")) n += 1;
  if (params.get("instock") === "1") n += 1;
  return n;
}

export function useActiveProductFilterCount(): number {
  const params = useSearchParams();
  return activeFilterCount(params);
}

export function ProductFilters({
  tree,
  brands,
  facets,
  basePath = "/products",
  showCategoryTree = true,
}: {
  tree: ProductCategoryTreeNode[];
  brands: Brand[];
  facets: ProductFacets;
  basePath?: string;
  showCategoryTree?: boolean;
}) {
  return (
    <aside className="soft-card hidden p-4 sm:p-5 lg:block">
      <ProductFiltersPanel
        tree={tree}
        brands={brands}
        facets={facets}
        variant="sidebar"
        basePath={basePath}
        showCategoryTree={showCategoryTree}
      />
    </aside>
  );
}

export function ProductFiltersPanel({
  tree,
  brands,
  facets,
  variant,
  basePath = "/products",
  showCategoryTree = true,
}: {
  tree: ProductCategoryTreeNode[];
  brands: Brand[];
  facets: ProductFacets;
  variant: "sidebar" | "sheet";
  basePath?: string;
  showCategoryTree?: boolean;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");

  const pathCategory = basePath.startsWith("/categories/")
    ? basePath.slice("/categories/".length).split("/")[0]
    : "";
  const activeCategory = params.get("category") || pathCategory;
  const activeSubcategory = params.get("subcategory") ?? "";
  const activeBrand = params.get("brand") ?? "";
  const activeFinish = params.get("finish") ?? "";
  const instock = params.get("instock") === "1";
  const urlPriceMin = params.get("priceMin");
  const urlPriceMax = params.get("priceMax");

  const boundMinM = useMemo(() => Math.floor(facets.priceBounds.min / MILLION), [facets.priceBounds.min]);
  const boundMaxM = useMemo(
    () => Math.max(boundMinM + 1, Math.ceil(facets.priceBounds.max / MILLION)),
    [boundMinM, facets.priceBounds.max],
  );
  const sliderMinM = urlPriceMin ? Number(urlPriceMin) / MILLION : boundMinM;
  const sliderMaxM = urlPriceMax ? Number(urlPriceMax) / MILLION : boundMaxM;

  const brandList = useMemo(() => {
    const counts = new Map(facets.brands.map((b) => [b.slug, b.count]));
    return brands
      .map((b) => ({ ...b, count: counts.get(b.slug) ?? 0 }))
      .filter((b) => b.count > 0)
      .sort((a, b) => b.count - a.count);
  }, [brands, facets.brands]);

  function push(next: URLSearchParams) {
    next.delete("page");
    const s = next.toString();
    router.push(s ? `${basePath}?${s}` : basePath);
  }

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    push(next);
  }

  function setCategory(category: string, subcategory: string) {
    const next = new URLSearchParams(params.toString());
    next.delete("page");
    next.delete("category");

    if (!category) {
      next.delete("subcategory");
      const query = next.toString();
      router.push(query ? `/products?${query}` : "/products");
      return;
    }

    if (subcategory) next.set("subcategory", subcategory);
    else next.delete("subcategory");

    if (pathCategory) {
      const query = next.toString();
      const href = `/categories/${category}`;
      router.push(query ? `${href}?${query}` : href);
      return;
    }

    next.set("category", category);
    push(next);
  }

  function setPriceRange(min?: number, max?: number) {
    const next = new URLSearchParams(params.toString());
    if (min !== undefined && min > 0) next.set("priceMin", String(min));
    else next.delete("priceMin");
    if (max !== undefined && max > 0) next.set("priceMax", String(max));
    else next.delete("priceMax");
    push(next);
  }

  function commitSliderRange(loM: number, hiM: number) {
    const atFull = loM <= boundMinM && hiM >= boundMaxM;
    if (atFull) {
      setPriceRange(undefined, undefined);
      return;
    }
    setPriceRange(
      loM > boundMinM ? Math.round(loM * MILLION) : undefined,
      hiM < boundMaxM ? Math.round(hiM * MILLION) : undefined,
    );
  }

  function onSearch(e: FormEvent) {
    e.preventDefault();
    update("q", q.trim());
  }

  function clearAll() {
    setQ("");
    router.push(basePath);
  }

  const hasFilters = activeFilterCount(params) > 0;
  const sort = (params.get("sort") as SortKey) || "newest";

  return (
    <div className={cn("space-y-6", variant === "sheet" && "space-y-5 pb-2")}>
      {variant === "sidebar" ? (
        <div>
          <p className="text-sm font-semibold">فیلتر محصولات</p>
          <p className="mt-1 text-xs text-[var(--muted)]">دسته، برند، قیمت و فینیش</p>
        </div>
      ) : null}

      <form onSubmit={onSearch}>
        <FilterSection title="جستجو">
          <div className="flex flex-col gap-3">
            <label className="relative block">
              <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="نام محصول یا برند…"
                className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] pr-10 pl-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </label>
            <button type="submit" className="h-11 rounded-xl bg-gold text-sm font-medium text-ink hover:bg-gold-soft">
              جستجو
            </button>
          </div>
        </FilterSection>
      </form>

      <FilterSection title="مرتب‌سازی">
        <ProductSortPicker value={sort} onChange={(v) => update("sort", v === "newest" ? "" : v)} />
      </FilterSection>

      {showCategoryTree ? (
        <FilterSection title="دسته‌بندی">
          <ProductCategoryTree
            tree={tree}
            activeCategory={activeCategory}
            activeSubcategory={activeSubcategory}
            onSelect={setCategory}
          />
        </FilterSection>
      ) : null}

      <FilterSection title="برند">
        <ul className="max-h-48 space-y-0.5 overflow-y-auto pr-1">
          <li>
            <button
              type="button"
              onClick={() => update("brand", "")}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm",
                !activeBrand ? "bg-gold/12 font-medium text-gold-deep" : "hover:bg-[var(--surface-2)]",
              )}
            >
              همه برندها
            </button>
          </li>
          {brandList.map((brand) => (
            <li key={brand.id}>
              <button
                type="button"
                onClick={() => update("brand", activeBrand === brand.slug ? "" : brand.slug)}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm",
                  activeBrand === brand.slug
                    ? "bg-gold/12 font-medium text-gold-deep dark:text-gold-soft"
                    : "hover:bg-[var(--surface-2)]",
                )}
              >
                <span>{brand.name}</span>
                <span className="text-xs text-[var(--muted)]">{formatNumber(brand.count)}</span>
              </button>
            </li>
          ))}
        </ul>
      </FilterSection>

      <FilterSection title="فینیش">
        <div className="flex flex-wrap gap-2">
          {facets.finishes.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => update("finish", activeFinish === f.value ? "" : f.value)}
              className={cn(
                "rounded-full border px-2.5 py-1.5 text-xs transition",
                activeFinish === f.value
                  ? "border-gold bg-gold/15 text-gold-deep"
                  : "border-[var(--line)] hover:border-gold",
              )}
            >
              {FINISH_LABELS[f.value] ?? f.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="محدوده قیمت">
        <p className="text-xs text-[var(--muted)]">
          {formatNumber(boundMinM)}–{formatNumber(boundMaxM)} میلیون تومان
        </p>
        <PriceRangeSlider
          min={boundMinM}
          max={boundMaxM}
          step={1}
          valueMin={sliderMinM}
          valueMax={sliderMaxM}
          onCommit={commitSliderRange}
        />
      </FilterSection>

      <FilterSection title="موجودی">
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--line)] px-3 py-3 text-sm">
          <span>فقط کالاهای موجود</span>
          <input
            type="checkbox"
            checked={instock}
            onChange={(e) => update("instock", e.target.checked ? "1" : "")}
            className="size-4 rounded border-[var(--line)] accent-[var(--color-gold)]"
          />
        </label>
      </FilterSection>

      {hasFilters ? (
        <button
          type="button"
          onClick={clearAll}
          className={cn(
            "text-sm text-gold-deep hover:underline",
            variant === "sheet" && "w-full rounded-xl border border-dashed border-[var(--line)] py-2.5",
          )}
        >
          پاک کردن فیلترها
        </button>
      ) : null}
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0">
      <p className="mb-3 text-xs font-medium text-[var(--muted)]">{title}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}