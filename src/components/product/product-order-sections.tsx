"use client";

import dynamic from "next/dynamic";
import type { Product, ProductReview } from "@/models/product";
import { LazyInView } from "@/components/ui/lazy-in-view";
import { ProductRelatedSkeleton, ProductTabsSkeleton } from "@/components/ui/page-skeleton";

const ProductDetailTabs = dynamic(
  () =>
    import("@/components/product/product-detail-tabs").then((mod) => ({
      default: mod.ProductDetailTabs,
    })),
  { ssr: false, loading: () => <ProductTabsSkeleton /> },
);

const ProductRelatedCarousel = dynamic(
  () =>
    import("@/components/product/product-related-carousel").then((mod) => ({
      default: mod.ProductRelatedCarousel,
    })),
  { ssr: false, loading: () => <ProductRelatedSkeleton /> },
);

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
      <LazyInView fallback={<ProductTabsSkeleton />} minHeight="18rem">
        <ProductDetailTabs product={product} reviews={reviews} />
      </LazyInView>
      <LazyInView fallback={<ProductRelatedSkeleton />} minHeight="14rem" rootMargin="360px">
        <ProductRelatedCarousel products={related} />
      </LazyInView>
    </>
  );
}