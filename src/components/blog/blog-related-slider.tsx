"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPost } from "@/models";
import { AppImage } from "@/components/media/app-image";
import { formatDate } from "@/lib/format";

export function BlogRelatedSlider({ posts }: { posts: BlogPost[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(delta: number) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  }

  if (!posts.length) return null;

  return (
    <section className="mt-14 border-t border-[var(--line)] pt-10" aria-labelledby="related-blog-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 id="related-blog-heading" className="font-display text-2xl">
          مطالب مرتبط
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-320)}
            className="flex size-9 items-center justify-center rounded-full border border-[var(--line)] transition hover:border-gold"
            aria-label="قبلی"
          >
            <ChevronRight className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(320)}
            className="flex size-9 items-center justify-center rounded-full border border-[var(--line)] transition hover:border-gold"
            aria-label="بعدی"
          >
            <ChevronLeft className="size-4" />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="soft-card soft-card-lift w-[min(85vw,18rem)] shrink-0 snap-start overflow-hidden"
          >
            <AppImage
              src={post.cover}
              alt={post.title}
              className="aspect-[16/10]"
              sizes="288px"
              imageClassName="group-hover:scale-105"
            />
            <div className="p-4">
              <p className="text-[11px] text-gold-deep dark:text-gold-soft">
                {post.category} · {formatDate(post.publishedAt)}
              </p>
              <h3 className="heading-display mt-2 line-clamp-2 text-sm leading-6">{post.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}