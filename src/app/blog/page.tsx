import { Suspense } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { BlogFilters } from "@/components/blog/blog-filters";
import { BlogFiltersMobile } from "@/components/blog/blog-filters-mobile";
import { BlogPostCard } from "@/components/blog/blog-post-card";
import { getBlogFacets, queryBlogPosts, BLOG_PAGE_SIZE, type BlogSort } from "@/services/blog.service";
import { blogCategoryLabel } from "@/lib/blog-taxonomy";
import { formatNumber } from "@/lib/format";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { collectionJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Pagination, withPageParam } from "@/components/ui/pagination";
import { joinSummary, pageCountOf, parsePage, queryString } from "@/lib/search-params";
import {
  CatalogMobileFiltersFallback,
  CatalogSidebar,
  CatalogSidebarFallback,
  CatalogSplit,
  ResultCountLine,
} from "@/components/layout/catalog-split";

export const metadata = pageMetadata({
  title: "مجله راهنمای خرید",
  description:
    "راهنمای انتخاب شیرآلات، روشویی، فلاش تانک توکار، هود و فر توکار؛ محتوایی که قبل از خرید در خورشید به کار می‌آید.",
  path: "/blog",
  image: "/images/stock/bath-modern.jpg",
  imageAlt: "مجله راهنمای خرید فروشگاه خورشید",
  keywords: ["راهنمای خرید شیرآلات", "انتخاب روشویی", "سایز هود"],
});


export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: "مجله خورشید",
          description: "راهنمای خرید شیرآلات، روشویی، هود و نکات نصب برای خانه‌های واقعی ایران.",
          path: "/blog",
        })}
      />
      <PageHero
        eyebrow="Journal"
        title="مجله خورشید"
        description="راهنمای خرید شیرآلات، روشویی، هود و نکات نصب برای خانه‌های واقعی ایران."
        image="/images/stock/bath-modern.jpg"
        imageAlt="سرویس مدرن؛ مجله راهنمای خرید خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/blog", label: "مجله" })}
      />
      <Suspense
        fallback={
          <Container className="py-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
              <CatalogSidebarFallback />
              <div className="min-w-0 flex-1 space-y-8">
                <div className="skeleton-shimmer soft-card h-12 w-full lg:hidden" />
                <div className="skeleton-shimmer soft-card aspect-[21/9] w-full" />
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="skeleton-shimmer soft-card h-80" />
                  <div className="skeleton-shimmer soft-card h-80" />
                </div>
              </div>
            </div>
          </Container>
        }
      >
        <BlogCatalog searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function BlogCatalog({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const raw = await searchParams;
  const category = queryString(raw, "category");
  const tag = queryString(raw, "tag");
  const q = queryString(raw, "q");
  const sortRaw = queryString(raw, "sort") ?? "newest";
  const sort: BlogSort =
    sortRaw === "oldest" || sortRaw === "short" || sortRaw === "newest" ? sortRaw : "newest";

  const [facets, result] = await Promise.all([
    getBlogFacets(),
    queryBlogPosts({
      category,
      tag,
      q,
      sort,
      page: parsePage(queryString(raw, "page")),
      pageSize: BLOG_PAGE_SIZE,
    }),
  ]);

  const hasActiveFilters = Boolean(category || tag || q || sort !== "newest");
  const paginating = result.total > result.pageSize;
  const showFeatured = !hasActiveFilters && result.page === 1 && !paginating;
  const featured = showFeatured && result.items.length > 0 ? result.items[0] : null;
  const gridPosts = featured ? result.items.slice(1) : result.items;
  const filterSummary = joinSummary([
    category ? blogCategoryLabel(category) : null,
    tag ? `برچسب: ${tag}` : null,
    q ? `جستجو: «${q}»` : null,
  ]);

  return (
    <Container className="py-10">
      <CatalogSplit
        sidebar={
          <Suspense fallback={<CatalogSidebarFallback />}>
            <CatalogSidebar>
              <BlogFilters facets={facets} />
            </CatalogSidebar>
          </Suspense>
        }
      >
          <Suspense fallback={<CatalogMobileFiltersFallback />}>
            <BlogFiltersMobile facets={facets} resultCount={result.total} />
          </Suspense>
          <ResultCountLine
            countLabel={`${formatNumber(result.total)} مطلب`}
            summary={filterSummary}
          />

          {result.items.length === 0 ? (
            <div className="mt-10">
              <EmptyState
                title="مطلبی با این فیلتر پیدا نشد"
                description="دسته، برچسب یا عبارت جستجو را تغییر دهید."
              />
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {featured ? <BlogPostCard post={featured} featured /> : null}
              {gridPosts.length ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-2">
                  {gridPosts.map((post) => (
                    <BlogPostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : null}
              <Pagination
                page={result.page}
                pageCount={pageCountOf(result.total, result.pageSize)}
                total={result.total}
                pageSize={result.pageSize}
                hrefFor={(p) => withPageParam("/blog", raw, p)}
                itemLabel="مطلب"
              />
            </div>
          )}
      </CatalogSplit>
    </Container>
  );
}