import type { Finish, ProductFilters, SortKey } from "@/models";
import { FINISH_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { CATALOG_PAGE_SIZE } from "@/services/product.service";
import {
  joinSummary,
  parsePage,
  parsePrice,
  queryString,
  type SearchQuery,
} from "@/lib/search-params";

const FINISH_VALUES = Object.keys(FINISH_LABELS) as Finish[];
const SORT_VALUES: SortKey[] = ["newest", "popular", "price-asc", "price-desc", "rating"];

function asFinish(raw: string | undefined): Finish | undefined {
  return raw && FINISH_VALUES.includes(raw as Finish) ? (raw as Finish) : undefined;
}

function asSort(raw: string | undefined): SortKey {
  return raw && SORT_VALUES.includes(raw as SortKey) ? (raw as SortKey) : "newest";
}

export function productFiltersFromQuery(
  query: SearchQuery,
  extras: Pick<ProductFilters, "category" | "subcategory" | "pageSize"> = {},
): ProductFilters {
  return {
    query: queryString(query, "q"),
    category: extras.category ?? queryString(query, "category"),
    subcategory: extras.subcategory ?? queryString(query, "subcategory"),
    brand: queryString(query, "brand"),
    finish: asFinish(queryString(query, "finish")),
    minPrice: parsePrice(queryString(query, "priceMin")),
    maxPrice: parsePrice(queryString(query, "priceMax")),
    inStock: queryString(query, "instock") === "1",
    sort: asSort(queryString(query, "sort")),
    page: parsePage(queryString(query, "page")),
    pageSize: extras.pageSize ?? CATALOG_PAGE_SIZE,
  };
}

export function productFilterSummary(
  query: SearchQuery,
  extra: Array<string | null | false | undefined> = [],
): string {
  const q = queryString(query, "q");
  const finish = asFinish(queryString(query, "finish"));
  const priceMin = parsePrice(queryString(query, "priceMin"));
  const priceMax = parsePrice(queryString(query, "priceMax"));

  return joinSummary([
    q ? `جستجو: «${q}»` : null,
    ...extra,
    queryString(query, "brand") ? "برند" : null,
    finish ? FINISH_LABELS[finish] : null,
    priceMin !== undefined || priceMax !== undefined
      ? `قیمت ${priceMin !== undefined ? formatPrice(priceMin) : "…"} تا ${priceMax !== undefined ? formatPrice(priceMax) : "…"}`
      : null,
    queryString(query, "instock") === "1" ? "موجود" : null,
  ]);
}
