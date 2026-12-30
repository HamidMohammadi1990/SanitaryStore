"use client";

import { useState } from "react";
import { List } from "lucide-react";
import type { ProductReview } from "@/models/product";
import { Rating } from "@/components/ui/rating";
import { ProductReviewCard } from "@/components/product/product-review-card";
import { CarouselShell } from "@/components/product/carousel-shell";
import { useCarouselOffset } from "@/hooks/use-carousel-offset";
import { ScrollDialog } from "@/components/ui/scroll-dialog";
import { formatNumber } from "@/lib/format";
import { useProductReviewsStore } from "@/store/product-reviews.store";
import { useHydrated } from "@/hooks/use-hydrated";

const EMPTY_REVIEWS: ProductReview[] = [];
const ALL_REVIEWS_MIN = 10;

function ratingBars(reviews: ProductReview[]) {
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((item) => Math.round(item.rating) === star).length,
  }));
  const total = Math.max(1, reviews.length);
  return counts.map((item) => ({ ...item, ratio: item.count / total }));
}

export function ProductReviewsCarousel({
  productId,
  reviews,
  averageRating,
  reviewCount,
}: {
  productId: string;
  reviews: ProductReview[];
  averageRating: number;
  reviewCount: number;
}) {
  const [allOpen, setAllOpen] = useState(false);
  const hydrated = useHydrated();
  const local = useProductReviewsStore((state) => state.byProductId[productId]) ?? EMPTY_REVIEWS;
  const all = hydrated ? [...local, ...reviews] : reviews;
  const {
    viewportRef,
    itemRef,
    slideWidth,
    canPrev,
    canNext,
    shift,
    page,
    pageCount,
    trackTransform,
    isDragging,
    viewportHandlers,
    onClickCaptureGuard,
  } = useCarouselOffset(all.length, 1, { fullWidthBelowPx: 640 });
  const bars = ratingBars(all);
  const totalCount = reviewCount + (hydrated ? local.length : 0);

  if (!all.length) {
    return (
      <p className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-10 text-center text-sm text-[var(--muted)]">
        هنوز نظری برای این محصول ثبت نشده است.
      </p>
    );
  }

  return (
    <div className="product-reviews">
      <div className="product-reviews__summary">
        <div className="product-reviews__score">
          <p className="font-display text-5xl font-semibold leading-none">{averageRating.toFixed(1)}</p>
          <Rating value={averageRating} />
          <p className="text-xs text-[var(--muted)]">{formatNumber(totalCount)} نظر ثبت‌شده</p>
        </div>
        <ul className="product-reviews__bars" aria-label="توزیع امتیاز">
          {bars.map((item) => (
            <li key={item.star}>
              <span>{formatNumber(item.star)}</span>
              <span className="product-reviews__track">
                <span className="product-reviews__fill" style={{ width: `${Math.round(item.ratio * 100)}%` }} />
              </span>
              <span className="tabular-nums">{formatNumber(item.count)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <CarouselShell
          viewportRef={viewportRef}
          canPrev={canPrev}
          canNext={canNext}
          onPrev={() => shift("prev")}
          onNext={() => shift("next")}
          page={page}
          pageCount={pageCount}
          viewportHandlers={viewportHandlers}
          trackClassName={isDragging ? "transition-none!" : undefined}
          trackStyle={{
            transform: trackTransform,
            transition: isDragging ? undefined : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {all.map((review, index) => (
            <div
              key={review.id}
              ref={index === 0 ? itemRef : undefined}
              className="shrink-0"
              style={slideWidth ? { width: slideWidth } : { width: "min(88vw, 21rem)" }}
              onClickCapture={onClickCaptureGuard}
            >
              <ProductReviewCard review={review} layout="carousel" className="h-full w-full min-w-0" />
            </div>
          ))}
        </CarouselShell>

        {all.length >= ALL_REVIEWS_MIN ? (
          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={() => setAllOpen(true)}
              className="inline-flex touch-manipulation items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium transition-colors hover:border-gold/40"
            >
              <List className="size-4 text-gold-deep dark:text-gold-soft" aria-hidden />
              مشاهدهٔ همه نظرات
              <span className="text-xs text-[var(--muted)]">({formatNumber(all.length)})</span>
            </button>
          </div>
        ) : null}
      </div>

      {all.length >= ALL_REVIEWS_MIN ? (
        <ScrollDialog
          open={allOpen}
          onClose={() => setAllOpen(false)}
          title="همهٔ نظرات خریداران"
          subtitle={`${formatNumber(all.length)} نظر در این فهرست`}
          className="sm:max-w-2xl"
          bodyClassName="space-y-3"
        >
          {all.map((review) => (
            <ProductReviewCard key={review.id} review={review} layout="list" />
          ))}
        </ScrollDialog>
      ) : null}
    </div>
  );
}