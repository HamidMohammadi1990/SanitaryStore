"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ClipboardList, FileText, MessageCircle } from "lucide-react";
import type { Product, ProductReview } from "@/models/product";
import { ProductDescription } from "@/components/product/product-description";
import { Bone } from "@/components/ui/page-skeleton";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const ProductReviewsCarousel = dynamic(
  () =>
    import("@/components/product/product-reviews-carousel").then((mod) => ({
      default: mod.ProductReviewsCarousel,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4" aria-hidden>
        <Bone className="h-36 w-full" />
        <Bone className="h-36 w-full" />
      </div>
    ),
  },
);

const ProductReviewForm = dynamic(
  () =>
    import("@/components/product/product-review-form").then((mod) => ({
      default: mod.ProductReviewForm,
    })),
  { ssr: false },
);

type TabId = "specs" | "description" | "reviews";

export function ProductDetailTabs({
  product,
  reviews,
}: {
  product: Product;
  reviews: ProductReview[];
}) {
  const [tab, setTab] = useState<TabId>("specs");

  const tabs = [
    { id: "specs" as const, label: "مشخصات فنی", icon: ClipboardList },
    { id: "description" as const, label: "توضیحات", icon: FileText },
    {
      id: "reviews" as const,
      label: `نظرات (${formatNumber(product.reviewCount)})`,
      icon: MessageCircle,
    },
  ];

  return (
    <section id="product-details" className="mt-14 scroll-mt-24 sm:mt-16">
      <div
        role="tablist"
        aria-label="جزئیات محصول"
        className="flex gap-1 border-b border-[var(--line)]"
      >
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              "-mb-px inline-flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition",
              tab === item.id
                ? "border-gold text-foreground"
                : "border-transparent text-[var(--muted)] hover:text-foreground",
            )}
          >
            <item.icon className="size-4 shrink-0" aria-hidden />
            {item.label}
          </button>
        ))}
      </div>

      <div className="pt-8">
        {tab === "specs" ? (
          <div role="tabpanel">
            <h2 className="sr-only">مشخصات فنی</h2>
            <dl className="product-spec-table">
              {product.specs.map((spec) => (
                <div key={spec.label} className="product-spec-table__row">
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
              <div className="product-spec-table__row">
                <dt>کشور ساخت</dt>
                <dd>{product.origin}</dd>
              </div>
              <div className="product-spec-table__row">
                <dt>گارانتی</dt>
                <dd>{formatNumber(product.warrantyMonths)} ماه</dd>
              </div>
            </dl>
          </div>
        ) : null}

        {tab === "description" ? (
          <div role="tabpanel">
            <ProductDescription product={product} />
          </div>
        ) : null}

        {tab === "reviews" ? (
          <div role="tabpanel">
            <ProductReviewsCarousel
              productId={product.id}
              reviews={reviews}
              averageRating={product.rating}
              reviewCount={product.reviewCount}
            />
            {reviews.length ? <ProductReviewForm productId={product.id} /> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
