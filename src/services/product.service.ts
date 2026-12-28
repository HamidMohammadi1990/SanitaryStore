import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import type { Finish, Paginated, Product, ProductFilters, SortKey } from "@/models";
import { FINISH_LABELS } from "@/lib/constants";

export interface ProductFacets {
  priceBounds: { min: number; max: number };
  brands: { slug: string; name: string; count: number }[];
  finishes: { value: Finish; label: string; count: number }[];
}

/** مضرب ۲ و ۳ تا گرید فروشگاه (۲ ستونه / ۳ ستونه) پر بماند. */
export const CATALOG_PAGE_SIZE = 12;

const DEFAULT_PAGE_SIZE = CATALOG_PAGE_SIZE;

async function getCatalog(): Promise<Product[]> {
  "use cache";
  return products;
}

function sortProducts(list: Product[], sort: SortKey = "newest"): Product[] {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "popular":
      return copy.sort((a, b) => b.reviewCount - a.reviewCount);
    default:
      return copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
  }
}

export async function queryProducts(
  filters: ProductFilters = {},
): Promise<Paginated<Product>> {
  const catalog = await getCatalog();
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? DEFAULT_PAGE_SIZE;

  const filtered = catalog.filter((product) => {
    if (filters.query) {
      const q = filters.query.trim().toLowerCase();
      const brand = brands.find((item) => item.id === product.brandId);
      const haystack = `${product.name} ${product.shortDescription} ${brand?.name ?? ""}`.toLowerCase();
      if (!haystack.includes(q) && !product.tags.some((tag) => tag.includes(filters.query!))) {
        return false;
      }
    }

    if (filters.category) {
      const category = categories.find(
        (item) => item.slug === filters.category || item.id === filters.category,
      );
      if (!category) return false;
      if (category.parentId) {
        if (product.subcategoryId !== category.id) return false;
      } else if (product.categoryId !== category.id) {
        return false;
      }
    }

    if (filters.subcategory && product.subcategoryId !== filters.subcategory) {
      return false;
    }

    if (filters.brand) {
      const brand = brands.find(
        (item) => item.slug === filters.brand || item.id === filters.brand,
      );
      if (!brand || product.brandId !== brand.id) return false;
    }

    if (filters.finish && !product.finishes.includes(filters.finish)) return false;
    if (filters.inStock && !product.inStock) return false;
    if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;
    return true;
  });

  const sorted = sortProducts(filtered, filters.sort);
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(Math.max(1, page), pageCount);
  const start = (safePage - 1) * pageSize;

  return {
    items: sorted.slice(start, start + pageSize),
    total: sorted.length,
    page: safePage,
    pageSize,
  };
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const catalog = await getCatalog();
  return catalog.find((product) => product.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const catalog = await getCatalog();
  return catalog.find((product) => product.id === id);
}

export async function getRelatedProducts(product: Product): Promise<Product[]> {
  const catalog = await getCatalog();
  const related = product.relatedIds
    .map((id) => catalog.find((item) => item.id === id))
    .filter((item): item is Product => Boolean(item));

  if (related.length >= 4) return related.slice(0, 4);

  const extras = catalog.filter(
    (item) =>
      item.id !== product.id &&
      !related.some((rel) => rel.id === item.id) &&
      (item.categoryId === product.categoryId || item.brandId === product.brandId),
  );

  return [...related, ...extras].slice(0, 4);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const catalog = await getCatalog();
  return catalog.filter((product) => product.isBestSeller).slice(0, 8);
}

export async function getNewProducts(): Promise<Product[]> {
  const catalog = await getCatalog();
  return catalog.filter((product) => product.isNew).slice(0, 8);
}

export async function getPriceBounds(): Promise<{ min: number; max: number }> {
  const catalog = await getCatalog();
  const prices = catalog.map((product) => product.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export async function getProductFacets(): Promise<ProductFacets> {
  const catalog = await getCatalog();
  const brandCount = new Map<string, number>();
  const finishCount = new Map<Finish, number>();
  let min = catalog[0]?.price ?? 0;
  let max = catalog[0]?.price ?? 0;

  for (const product of catalog) {
    min = Math.min(min, product.price);
    max = Math.max(max, product.price);
    const brand = brands.find((b) => b.id === product.brandId);
    if (brand) brandCount.set(brand.slug, (brandCount.get(brand.slug) ?? 0) + 1);
    for (const finish of product.finishes) {
      finishCount.set(finish, (finishCount.get(finish) ?? 0) + 1);
    }
  }

  const brandFacets = [...brandCount.entries()]
    .map(([slug, count]) => {
      const brand = brands.find((b) => b.slug === slug);
      return { slug, name: brand?.name ?? slug, count };
    })
    .sort((a, b) => b.count - a.count);

  const finishFacets = [...finishCount.entries()]
    .map(([value, count]) => ({
      value,
      label: FINISH_LABELS[value] ?? value,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  return { priceBounds: { min, max }, brands: brandFacets, finishes: finishFacets };
}
