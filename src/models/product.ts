import type { Finish, ID, SortKey } from "./common";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verifiedPurchase?: boolean;
}

export interface Product {
  id: ID;
  slug: string;
  name: string;
  brandId: ID;
  categoryId: ID;
  subcategoryId?: ID;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  finishes: Finish[];
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  warrantyMonths: number;
  origin: string;
  specs: ProductSpec[];
  tags: string[];
  relatedIds: ID[];
}

export interface ProductFilters {
  query?: string;
  category?: string;
  subcategory?: string;
  brand?: string;
  finish?: Finish;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortKey;
  page?: number;
  pageSize?: number;
}
