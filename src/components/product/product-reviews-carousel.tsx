"use client";

import { BadgeCheck } from "lucide-react";
import type { ProductReview } from "@/models/product";
import { Rating } from "@/components/ui/rating";
import { CarouselShell } from "@/components/product/carousel-shell";
import { useCarouselOffset } from "@/hooks/use-carousel-offset";
import { formatNumber } from "@/lib/format";
import { useProductReviewsStore } from "@/store/product-reviews.store";
import { useHydrated } from "@/hooks/use-hydrated";

const EMPTY_REVIEWS: ProductReview[] = [];

function formatReviewDate(iso: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

function initials(name: string) {
  const parts = name.replace(/[.\u200c]/g, " ").trim().split(/\s+/);
  return (parts[0]?.[0] ?? "ک") + (parts[1]?.[0] ?? "");
}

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
  const hydrated = useHydrated();
  const local = useProductReviewsStore((state) => state.byProductId[productId]) ?? EMPTY_REVIEWS;
  const all = hydrated ? [...local, ...reviews] : reviews;
  const { viewportRef, itemRef, stepPx, offset, canPrev, canNext, shift, page, pageCount } =
    useCarouselOffset(all.length, 1);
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

      <CarouselShell
        viewportRef={viewportRef}
        canPrev={canPrev}
        canNext={canNext}
        onPrev={() => shift("prev")}
        onNext={() => shift("next")}
        page={page}
        pageCount={pageCount}
        trackStyle={{
          transform: `translate3d(${offset * stepPx}px, 0, 0)`,
          transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {all.map((review, index) => (
          <article
            key={review.id}
            ref={index === 0 ? itemRef : undefined}
            className="product-review w-[min(88vw,21rem)] shrink-0 sm:w-[21rem]"
          >
            <header className="product-review__head">
              <span className="product-review__avatar" aria-hidden>
                {initials(review.authorName)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold">{review.authorName}</p>
                  {review.verifiedPurchase ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gold-deep dark:text-gold-soft">
                      <BadgeCheck className="size-3.5" aria-hidden />
                      خرید تأییدشده
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{formatReviewDate(review.createdAt)}</p>
              </div>
            </header>
            <div className="mt-3">
              <Rating value={review.rating} />
            </div>
            <h3 className="mt-3 text-[0.95rem] font-semibold leading-snug">{review.title}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{review.body}</p>
          </article>
        ))}
      </CarouselShell>
    </div>
  );
}
