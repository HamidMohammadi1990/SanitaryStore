"use client";

import type { Product, ProductReview } from "@/models/product";
import { ProductDetailTabs } from "@/components/product/product-detail-tabs";
import { ProductRelatedCarousel } from "@/components/product/product-related-carousel";

export function ProductOrderSections({
  product,
  reviews,
  related,
}: {
  product: Product;
  reviews: ProductReview[];
  related: Product[];
}) {
  return (
    <>
      <ProductDetailTabs product={product} reviews={reviews} />
      <ProductRelatedCarousel products={related} />
    </>
  );
}