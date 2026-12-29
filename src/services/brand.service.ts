import { brands } from "@/data/brands";
import { products } from "@/data/products";
import type { Brand } from "@/models";

function buildBrandsWithCounts(): Brand[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.brandId, (counts.get(product.brandId) ?? 0) + 1);
  }
  return brands.map((brand) => ({
    ...brand,
    productCount: counts.get(brand.id) ?? 0,
  }));
}

const brandsWithCounts = buildBrandsWithCounts();

async function getAll(): Promise<Brand[]> {
  "use cache";
  return brandsWithCounts;
}

export async function getBrands(): Promise<Brand[]> {
  return getAll();
}

export async function getFeaturedBrands(): Promise<Brand[]> {
  return brandsWithCounts.filter((brand) => brand.featured);
}

export async function getBrandBySlug(slug: string): Promise<Brand | undefined> {
  return brandsWithCounts.find((brand) => brand.slug === slug);
}

export async function getBrandById(id: string): Promise<Brand | undefined> {
  return brandsWithCounts.find((brand) => brand.id === id);
}