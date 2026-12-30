"use client";

import Link from "next/link";
import type { BlogPost } from "@/models";
import { AppImage } from "@/components/media/app-image";
import { CarouselShell } from "@/components/product/carousel-shell";
import { useCarouselOffset } from "@/hooks/use-carousel-offset";
import { formatDate } from "@/lib/format";

export function BlogRelatedSlider({ posts }: { posts: BlogPost[] }) {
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
  } = useCarouselOffset(posts.length, 1, { fullWidthBelowPx: 640 });

  if (!posts.length) return null;

  return (
    <section className="mt-14 border-t border-[var(--line)] pt-10" aria-labelledby="related-blog-heading">
      <h2 id="related-blog-heading" className="mb-5 font-display text-2xl">
        مطالب مرتبط
      </h2>
      <CarouselShell
        viewportRef={viewportRef}
        canPrev={canPrev}
        canNext={canNext}
        onPrev={() => shift("prev")}
        onNext={() => shift("next")}
        page={page}
        pageCount={pageCount}
        viewportHandlers={viewportHandlers}
        trackStyle={{
          transform: trackTransform,
          transition: isDragging ? undefined : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {posts.map((post, index) => (
          <div
            key={post.id}
            ref={index === 0 ? itemRef : undefined}
            className="shrink-0 sm:w-[16.5rem]"
            style={slideWidth ? { width: slideWidth } : undefined}
            onClickCapture={onClickCaptureGuard}
          >
            <Link href={`/blog/${post.slug}`} className="soft-card soft-card-lift block overflow-hidden">
              <AppImage
                src={post.cover}
                alt={post.title}
                className="aspect-[16/10]"
                sizes="264px"
                imageClassName="group-hover:scale-105"
              />
              <div className="p-4">
                <p className="text-[11px] text-gold-deep dark:text-gold-soft">
                  {post.category} · {formatDate(post.publishedAt)}
                </p>
                <h3 className="heading-display mt-2 line-clamp-2 text-sm leading-6">{post.title}</h3>
              </div>
            </Link>
          </div>
        ))}
      </CarouselShell>
    </section>
  );
}
