import { brands } from "@/data/brands";
import { products } from "@/data/products";
import type { Brand } from "@/models";

async function getAll(): Promise<Brand[]> {
  "use cache";
  return brands.map((brand) => ({
    ...brand,
    productCount: products.filter((product) => product.brandId === brand.id).length,
  }));
}

export async function getBrands(): Promise<Brand[]> {
  return getAll();
}

export async function getFeaturedBrands(): Promise<Brand[]> {
  const all = await getAll();
  return all.filter((brand) => brand.featured);
}

export async function getBrandBySlug(slug: string): Promise<Brand | undefined> {
  const all = await getAll();
  return all.find((brand) => brand.slug === slug);
}

export async function getBrandById(id: string): Promise<Brand | undefined> {
  const all = await getAll();
  return all.find((brand) => brand.id === id);
}
