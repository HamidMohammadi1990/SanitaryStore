import { Suspense } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ProductFilters } from "@/components/product/product-filters";
import { ProductFiltersMobile } from "@/components/product/product-filters-mobile";
import { ProductResults } from "@/components/product/product-results";
import { queryProducts, getProductFacets } from "@/services/product.service";
import { getCategoryTree } from "@/services/category.service";
import { getBrands } from "@/services/brand.service";
import { catalogImage } from "@/lib/catalog-images";
import { CatalogPageSkeleton } from "@/components/ui/page-skeleton";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { collectionJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { productFilterSummary, productFiltersFromQuery } from "@/lib/product-catalog-query";
import { queryString } from "@/lib/search-params";
import { formatNumber } from "@/lib/format";
import {
  CatalogMobileFiltersFallback,
  CatalogSidebar,
  CatalogSidebarFallback,
  CatalogSplit,
  ResultCountLine,
} from "@/components/layout/catalog-split";

const PRODUCTS_DESCRIPTION =
  "خرید شیرآلات، روشویی، فلاش تانک، هود، گاز و فر توکار از فروشگاه خورشید با گارانتی اصالت و خدمات نصب.";

export const metadata = pageMetadata({
  title: "فروشگاه شیرآلات و لوازم بهداشتی",
  description: PRODUCTS_DESCRIPTION,
  path: "/products",
  image: catalogImage.faucet,
  imageAlt: "کاتالوگ شیرآلات و لوازم بهداشتی خورشید",
  keywords: ["فروشگاه شیرآلات", "خرید روشویی", "هود آشپزخانه"],
});

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: "فروشگاه خورشید",
          description: PRODUCTS_DESCRIPTION,
          path: "/products",
        })}
      />
      <PageHero
        eyebrow="Shop"
        title="فروشگاه خورشید"
        description="کاتالوگ کامل شیرآلات، روشویی، فلاش تانک، سنگ توالت، هود، گاز رومیزی و فر توکار."
        image={catalogImage.hero}
        imageAlt="شوروم و کاتالوگ محصولات فروشگاه خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/products", label: "فروشگاه" })}
      />
      <Container className="py-10">
        <Suspense fallback={<CatalogPageSkeleton />}>
          <ProductsCatalog searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

async function ProductsCatalog({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const filters = productFiltersFromQuery(params);

  const [tree, brands, facets, result] = await Promise.all([
    getCategoryTree(),
    getBrands(),
    getProductFacets(),
    queryProducts(filters),
  ]);

  return (
    <CatalogSplit
      sidebar={
        <Suspense fallback={<CatalogSidebarFallback />}>
          <CatalogSidebar>
            <ProductFilters tree={tree} brands={brands} facets={facets} />
          </CatalogSidebar>
        </Suspense>
      }
    >
      <Suspense fallback={<CatalogMobileFiltersFallback />}>
        <ProductFiltersMobile tree={tree} brands={brands} facets={facets} resultCount={result.total} />
      </Suspense>
      <ResultCountLine
        countLabel={`${formatNumber(result.total)} محصول`}
        summary={productFilterSummary(params, [queryString(params, "category") ? "دسته انتخاب‌شده" : null])}
      />
      <ProductResults
        products={result.items}
        total={result.total}
        page={result.page}
        pageSize={result.pageSize}
        pathname="/products"
        searchParams={params}
        emptyTitle="محصولی با این فیلتر پیدا نشد"
        emptyDescription="فیلتر را تغییر دهید یا همه محصولات را ببینید."
      />
    </CatalogSplit>
  );
}