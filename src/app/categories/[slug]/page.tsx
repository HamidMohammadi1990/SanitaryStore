import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ProductFilters } from "@/components/product/product-filters";
import { ProductFiltersMobile } from "@/components/product/product-filters-mobile";
import { ProductResults } from "@/components/product/product-results";
import { getCategoryBySlug, getCategoryTree, getSubcategories } from "@/services/category.service";
import { queryProducts, getProductFacets } from "@/services/product.service";
import { getBrands } from "@/services/brand.service";
import Link from "next/link";
import { formatNumber } from "@/lib/format";
import { HeroPageSkeleton, CatalogPageSkeleton } from "@/components/ui/page-skeleton";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { collectionJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { categories } from "@/data/categories";
import { productFilterSummary, productFiltersFromQuery } from "@/lib/product-catalog-query";
import { queryString } from "@/lib/search-params";
import {
  CatalogMobileFiltersFallback,
  CatalogSidebar,
  CatalogSidebarFallback,
  CatalogSplit,
  ResultCountLine,
} from "@/components/layout/catalog-split";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "دسته", robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${category.name} | خرید و قیمت`,
    description: category.description,
    path: `/categories/${category.slug}`,
    image: category.image,
    imageAlt: category.name,
    keywords: [category.name],
  });
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense
      fallback={
        <>
          <HeroPageSkeleton />
          <Container className="py-10">
            <CatalogPageSkeleton />
          </Container>
        </>
      }
    >
      <CategoryDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryDetails({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const query = await searchParams;
  const subcategoryParam = queryString(query, "subcategory");
  const categoryBasePath = `/categories/${slug}`;
  const filters = productFiltersFromQuery(query, { category: category.slug });

  const [children, tree, brands, facets, result] = await Promise.all([
    getSubcategories(category.id),
    getCategoryTree(),
    getBrands(),
    getProductFacets(),
    queryProducts(filters),
  ]);

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: category.name,
          description: category.description,
          path: `/categories/${category.slug}`,
        })}
      />
      <PageHero
        eyebrow="Category"
        title={category.name}
        description={category.description}
        image={category.image}
        imageAlt={`${category.name} در فروشگاه خورشید`}
        breadcrumbs={breadcrumbTrail(
          { href: "/categories", label: "دسته‌بندی‌ها" },
          { label: category.name },
        )}
      />
      <Container className="py-10">
        <CatalogSplit
          sidebar={
            <Suspense fallback={<CatalogSidebarFallback />}>
              <CatalogSidebar>
                <ProductFilters
                  tree={tree}
                  brands={brands}
                  facets={facets}
                  basePath={categoryBasePath}
                />
              </CatalogSidebar>
            </Suspense>
          }
        >
            <Suspense fallback={<CatalogMobileFiltersFallback />}>
              <ProductFiltersMobile
                tree={tree}
                brands={brands}
                facets={facets}
                resultCount={result.total}
                basePath={categoryBasePath}
              />
            </Suspense>

            {children.length ? (
              <div className="mb-6 flex flex-wrap gap-2">
                <Link
                  href={categoryBasePath}
                  className={`rounded-2xl border px-4 py-2 text-sm transition ${
                    !subcategoryParam
                      ? "border-gold bg-gold/12 font-medium text-gold-deep"
                      : "border-[var(--line)] bg-[var(--surface)] hover:border-gold"
                  }`}
                >
                  همه {category.name}
                </Link>
                {children.map((child) => {
                  const active = subcategoryParam === child.id;
                  return (
                    <Link
                      key={child.id}
                      href={
                        active
                          ? categoryBasePath
                          : `${categoryBasePath}?subcategory=${encodeURIComponent(child.id)}`
                      }
                      className={`rounded-2xl border px-4 py-2 text-sm transition ${
                        active
                          ? "border-gold bg-gold/12 font-medium text-gold-deep"
                          : "border-[var(--line)] bg-[var(--surface)] hover:border-gold"
                      }`}
                    >
                      {child.name}
                      <span className="mr-2 text-xs text-[var(--muted)]">
                        {formatNumber(child.productCount)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : null}

            <ResultCountLine
              countLabel={`${formatNumber(result.total)} محصول در ${category.name}`}
              summary={productFilterSummary(query, [subcategoryParam ? "زیردسته" : null])}
            />
            <ProductResults
              products={result.items}
              total={result.total}
              page={result.page}
              pageSize={result.pageSize}
              pathname={categoryBasePath}
              searchParams={query}
              emptyTitle="محصولی با این فیلتر پیدا نشد"
              emptyDescription="فیلتر را تغییر دهید یا همه محصولات این دسته را ببینید."
            />
        </CatalogSplit>
      </Container>
    </>
  );
}