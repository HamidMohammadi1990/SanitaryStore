"use client";

import dynamic from "next/dynamic";
import type { BlogPost } from "@/models/blog";
import { LazyInView } from "@/components/ui/lazy-in-view";
import { ProductRelatedSkeleton } from "@/components/ui/page-skeleton";

const BlogRelatedSlider = dynamic(
  () =>
    import("@/components/blog/blog-related-slider").then((mod) => ({
      default: mod.BlogRelatedSlider,
    })),
  { ssr: false, loading: () => <ProductRelatedSkeleton /> },
);

export function BlogRelatedDeferred({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <LazyInView fallback={<ProductRelatedSkeleton />} rootMargin="320px" minHeight="12rem">
      <BlogRelatedSlider posts={posts} />
    </LazyInView>
  );
}