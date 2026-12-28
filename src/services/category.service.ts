import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category } from "@/models";

export interface CatalogSummary {
  productTotal: number;
  familyCount: number;
  specialtyGroupCount: number;
}

async function getAll(): Promise<Category[]> {
  "use cache";
  return categories.map((category) => ({
    ...category,
    productCount: products.filter((product) => {
      if (category.parentId) {
        return product.subcategoryId === category.id;
      }
      return product.categoryId === category.id;
    }).length,
  }));
}

export async function getCategories(): Promise<Category[]> {
  return getAll();
}

export async function getRootCategories(): Promise<Category[]> {
  const all = await getAll();
  return all.filter((category) => category.parentId === null);
}

export async function getFeaturedCategories(): Promise<Category[]> {
  const roots = await getRootCategories();
  return roots.filter((category) => category.featured);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const all = await getAll();
  return all.find((category) => category.slug === slug);
}

export async function getSubcategories(parentId: string): Promise<Category[]> {
  const all = await getAll();
  return all.filter((category) => category.parentId === parentId);
}

export async function getCategoryTree() {
  const roots = await getRootCategories();
  const all = await getAll();
  return roots.map((root) => ({
    ...root,
    children: all.filter((category) => category.parentId === root.id),
  }));
}

export async function getCatalogSummary(): Promise<CatalogSummary> {
  const roots = await getRootCategories();
  return {
    productTotal: products.length,
    familyCount: 2,
    specialtyGroupCount: roots.length,
  };
}
