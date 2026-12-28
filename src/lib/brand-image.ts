import type { Brand } from "@/models";
import { catalogImage } from "@/lib/catalog-images";

export function brandImagePath(slug: string): string {
  return `/images/brands/${slug}.svg?v=20261228b`;
}

export function getBrandImage(brand: Pick<Brand, "slug" | "image">): string {
  return brand.image || brandImagePath(brand.slug);
}

export const defaultBrandsHero = catalogImage.interior;