"use client";

import { useState } from "react";
import { List } from "lucide-react";
import type { BlogComment } from "@/models";
import { BlogCommentCard } from "@/components/blog/blog-comment-card";
import { CarouselShell } from "@/components/product/carousel-shell";
import { useCarouselOffset } from "@/hooks/use-carousel-offset";
import { ScrollDialog } from "@/components/ui/scroll-dialog";
import { formatNumber } from "@/lib/format";

const ALL_COMMENTS_MIN = 10;

export function BlogCommentsCarousel({ comments }: { comments: BlogComment[] }) {
  const [allOpen, setAllOpen] = useState(false);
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
  } = useCarouselOffset(comments.length, 1, { fullWidthBelowPx: 640 });

  if (!comments.length) {
    return (
      <p className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-10 text-center text-sm text-[var(--muted)]">
        هنوز نظری ثبت نشده — اولین نفر باشید.
      </p>
    );
  }

  return (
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
        {comments.map((comment, index) => (
          <div
            key={comment.id}
            ref={index === 0 ? itemRef : undefined}
            className="shrink-0"
            style={slideWidth ? { width: slideWidth } : { width: "min(88vw, 21rem)" }}
            onClickCapture={onClickCaptureGuard}
          >
            <BlogCommentCard comment={comment} layout="carousel" className="h-full w-full min-w-0" />
          </div>
        ))}
      </CarouselShell>

      {comments.length >= ALL_COMMENTS_MIN ? (
        <>
          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={() => setAllOpen(true)}
              className="inline-flex touch-manipulation items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium transition-colors hover:border-gold/40"
            >
              <List className="size-4 text-gold-deep dark:text-gold-soft" aria-hidden />
              مشاهدهٔ همه نظرات
              <span className="text-xs text-[var(--muted)]">({formatNumber(comments.length)})</span>
            </button>
          </div>

          <ScrollDialog
            open={allOpen}
            onClose={() => setAllOpen(false)}
            title="همهٔ نظرات"
            subtitle={`${formatNumber(comments.length)} نظر از خوانندگان`}
            bodyClassName="space-y-3"
          >
            {comments.map((comment) => (
              <BlogCommentCard key={comment.id} comment={comment} layout="list" />
            ))}
          </ScrollDialog>
        </>
      ) : null}
    </div>
  );
}