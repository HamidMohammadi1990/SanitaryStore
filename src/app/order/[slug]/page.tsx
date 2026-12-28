import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfoPanel } from "@/components/product/product-info-panel";
import { ProductDetailTabs } from "@/components/product/product-detail-tabs";
import { ProductRelatedCarousel } from "@/components/product/product-related-carousel";
import {
  getProductBySlug,
  getRelatedProducts,
} from "@/services/product.service";
import { getCategories } from "@/services/category.service";
import { getProductReviews } from "@/services/product-review.service";
import { ProductDetailSkeleton } from "@/components/ui/page-skeleton";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageMetadata, productJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "محصول", robots: { index: false, follow: false } };
  return pageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/order/${product.slug}`,
    image: product.images[0],
    imageAlt: product.name,
    keywords: product.tags,
  });
}

export default function ProductOrderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [categories, related, reviews] = await Promise.all([
    getCategories(),
    getRelatedProducts(product),
    getProductReviews(slug),
  ]);
  const category = categories.find((item) => item.id === product.categoryId);
  const subcategory = categories.find((item) => item.id === product.subcategoryId);

  const breadcrumbs = breadcrumbTrail(
    { href: "/products", label: "فروشگاه" },
    ...(category ? [{ href: `/categories/${category.slug}`, label: category.name }] : []),
    ...(subcategory
      ? [{ href: `/categories/${category?.slug}?subcategory=${subcategory.slug}`, label: subcategory.name }]
      : []),
    { label: product.name },
  );

  return (
    <div className="pb-16 sm:pb-20">
      <JsonLd data={productJsonLd(product, category)} />
      <Container className="pt-5 sm:pt-6">
        <Breadcrumbs items={breadcrumbs} className="mb-6 sm:mb-8" />

        <section className="product-layout" aria-label={product.name}>
          <ProductGallery
            images={product.images}
            alt={`${product.name} — تصویر محصول در فروشگاه خورشید`}
          />
          <ProductInfoPanel product={product} />
        </section>

        <ProductDetailTabs product={product} reviews={reviews} />
        <ProductRelatedCarousel products={related} />
      </Container>
    </div>
  );
}