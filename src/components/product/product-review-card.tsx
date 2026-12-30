"use client";

import { BadgeCheck } from "lucide-react";
import type { ProductReview } from "@/models/product";
import { Rating } from "@/components/ui/rating";
import { cn } from "@/lib/cn";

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

export function ProductReviewCard({
  review,
  className,
  layout = "carousel",
}: {
  review: ProductReview;
  className?: string;
  layout?: "carousel" | "list";
}) {
  return (
    <article
      className={cn("product-review", layout === "carousel" && "shrink-0 sm:w-[21rem]", layout === "list" && "w-full", className)}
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
  );
}