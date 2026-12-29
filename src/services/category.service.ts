import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category } from "@/models";

export interface CatalogSummary {
  productTotal: number;
  familyCount: number;
  specialtyGroupCount: number;
}

function buildCategoriesWithCounts(): Category[] {
  const byParentId = new Map<string, number>();
  const bySubcategoryId = new Map<string, number>();

  for (const product of products) {
    byParentId.set(product.categoryId, (byParentId.get(product.categoryId) ?? 0) + 1);
    if (product.subcategoryId) {
      bySubcategoryId.set(
        product.subcategoryId,
        (bySubcategoryId.get(product.subcategoryId) ?? 0) + 1,
      );
    }
  }

  return categories.map((category) => ({
    ...category,
    productCount: category.parentId
      ? (bySubcategoryId.get(category.id) ?? 0)
      : (byParentId.get(category.id) ?? 0),
  }));
}

const categoriesWithCounts = buildCategoriesWithCounts();

const rootCategories = categoriesWithCounts.filter((category) => category.parentId === null);

const categoryTree = rootCategories.map((root) => ({
  ...root,
  children: categoriesWithCounts.filter((category) => category.parentId === root.id),
}));

async function getAll(): Promise<Category[]> {
  "use cache";
  return categoriesWithCounts;
}

export async function getCategories(): Promise<Category[]> {
  return getAll();
}

export async function getRootCategories(): Promise<Category[]> {
  return rootCategories;
}

export async function getFeaturedCategories(): Promise<Category[]> {
  return rootCategories.filter((category) => category.featured);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return categoriesWithCounts.find((category) => category.slug === slug);
}

export async function getSubcategories(parentId: string): Promise<Category[]> {
  return categoriesWithCounts.filter((category) => category.parentId === parentId);
}

export async function getCategoryTree() {
  return categoryTree;
}

export async function getCatalogSummary(): Promise<CatalogSummary> {
  return {
    productTotal: products.length,
    familyCount: 2,
    specialtyGroupCount: rootCategories.length,
  };
}