"use client";

import dynamic from "next/dynamic";
import type { Brand } from "@/models";
import type { BlogPost } from "@/models/blog";
import { LazyInView } from "@/components/ui/lazy-in-view";

const BrandStrip = dynamic(
  () => import("@/components/home/brand-strip").then((mod) => ({ default: mod.BrandStrip })),
  { ssr: false },
);

const ServiceCta = dynamic(
  () => import("@/components/home/service-cta").then((mod) => ({ default: mod.ServiceCta })),
  { ssr: false },
);

const BlogPreview = dynamic(
  () => import("@/components/home/blog-preview").then((mod) => ({ default: mod.BlogPreview })),
  { ssr: false },
);

function SectionFallback({ tall }: { tall?: boolean }) {
  return (
    <div className="py-16" aria-hidden>
      <div
        className={`skeleton-shimmer mx-auto max-w-3xl rounded-2xl bg-[var(--surface-2)] ${tall ? "h-56" : "h-40"}`}
      />
    </div>
  );
}

export function HomeBelowFold({
  brands,
  posts,
}: {
  brands: Brand[];
  posts: BlogPost[];
}) {
  return (
    <>
      <LazyInView fallback={<SectionFallback />} rootMargin="320px">
        <BrandStrip brands={brands} />
      </LazyInView>
      <LazyInView fallback={<SectionFallback />} rootMargin="280px">
        <ServiceCta />
      </LazyInView>
      <LazyInView fallback={<SectionFallback tall />} rootMargin="240px">
        <BlogPreview posts={posts} />
      </LazyInView>
    </>
  );
}