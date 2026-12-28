import { Suspense } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { queryProducts } from "@/services/product.service";
import { ProductGridSkeleton } from "@/components/ui/page-skeleton";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { pageMetadata } from "@/lib/seo";
import { queryString } from "@/lib/search-params";

export const metadata = pageMetadata({
  title: "جستجوی محصولات",
  description: "جستجوی شیرآلات، روشویی، هود، گاز و لوازم بهداشتی در کاتالوگ خورشید.",
  path: "/search",
  noIndex: true,
});

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense
      fallback={
        <Container className="py-12">
          <ProductGridSkeleton count={6} />
        </Container>
      }
    >
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const q = queryString(params, "q") ?? "";
  const result = await queryProducts({ query: q, pageSize: 24 });

  return (
    <>
      <PageHero
        eyebrow="Search"
        title={q ? `نتایج «${q}»` : "جستجو"}
        description="نام محصول، برند یا دسته را جستجو کنید."
        breadcrumbs={
          q
            ? breadcrumbTrail({ href: "/search", label: "جستجو" }, { label: `«${q}»` })
            : breadcrumbTrail({ label: "جستجو" })
        }
      />
      <Container className="py-10">
        {result.items.length ? (
          <ProductGrid products={result.items} />
        ) : (
          <EmptyState title="نتیجه‌ای پیدا نشد" description="واژه دیگری مثل شودر، هود یا روشویی را امتحان کنید." />
        )}
      </Container>
    </>
  );
}
