import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export function normalizeSearch(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ");
}

function matches(haystack: string, query: string) {
  if (!query) return true;
  return normalizeSearch(haystack).includes(query);
}

export type QuickSearchKind = "category" | "subcategory" | "product";

export type QuickSearchItem = {
  kind: QuickSearchKind;
  id: string;
  href: string;
  title: string;
  subtitle: string;
  image: string;
  price?: number;
};

export type QuickSearchResult = {
  query: string;
  categories: QuickSearchItem[];
  subcategories: QuickSearchItem[];
  products: QuickSearchItem[];
};

const LIMIT = { category: 8, subcategory: 8, product: 10 };

export function quickSearch(raw: string): QuickSearchResult {
  const query = normalizeSearch(raw);
  const byId = new Map(categories.map((item) => [item.id, item]));
  const parents = categories.filter((item) => !item.parentId);
  const children = categories.filter((item) => item.parentId);

  const categoryItems: QuickSearchItem[] = [];
  for (const item of parents) {
    if (query && !matches(`${item.name} ${item.description} ${item.slug}`, query)) continue;
    categoryItems.push({
      kind: "category",
      id: item.id,
      href: `/categories/${item.slug}`,
      title: item.name,
      subtitle: item.description,
      image: item.image,
    });
    if (categoryItems.length >= LIMIT.category) break;
  }

  const subcategoryItems: QuickSearchItem[] = [];
  if (query) {
    for (const item of children) {
      const parent = item.parentId ? byId.get(item.parentId) : undefined;
      if (!matches(`${item.name} ${item.description} ${item.slug} ${parent?.name ?? ""}`, query)) {
        continue;
      }
      subcategoryItems.push({
        kind: "subcategory",
        id: item.id,
        href: parent
          ? `/categories/${parent.slug}?subcategory=${item.slug}`
          : `/categories/${item.slug}`,
        title: item.name,
        subtitle: parent ? `زیرمجموعه ${parent.name}` : item.description,
        image: item.image,
      });
      if (subcategoryItems.length >= LIMIT.subcategory) break;
    }
  }

  const productItems: QuickSearchItem[] = [];
  const catalog = query ? products : products.filter((item) => item.isBestSeller || item.isNew);

  for (const product of catalog) {
    const brand = brands.find((item) => item.id === product.brandId);
    const category = byId.get(product.categoryId);
    const haystack = [
      product.name,
      product.shortDescription,
      product.tags.join(" "),
      brand?.name ?? "",
      brand?.nameEn ?? "",
      category?.name ?? "",
    ].join(" ");
    if (query && !matches(haystack, query)) continue;
    productItems.push({
      kind: "product",
      id: product.id,
      href: `/order/${product.slug}`,
      title: product.name,
      subtitle: [brand?.name, category?.name].filter(Boolean).join(" · "),
      image: product.images[0],
      price: product.price,
    });
    if (productItems.length >= LIMIT.product) break;
  }

  return {
    query: raw.trim(),
    categories: categoryItems,
    subcategories: subcategoryItems,
    products: productItems,
  };
}
