import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BrandDetailSkeleton } from "@/components/ui/page-skeleton";
import { getBrandBySlug } from "@/services/brand.service";
import { queryProducts } from "@/services/product.service";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { brandJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { brands } from "@/data/brands";
import { getBrandImage } from "@/lib/brand-image";

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);
  if (!brand) return { title: "برند", robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${brand.name} (${brand.nameEn})`,
    description: `${brand.description} تخصص: ${brand.specialty}. محصولات ${brand.name} با گارانتی رسمی در خورشید.`,
    path: `/brands/${brand.slug}`,
    image: getBrandImage(brand),
    imageAlt: `لوگوی ${brand.name}`,
    keywords: [brand.name, brand.nameEn, brand.specialty],
  });
}

export default function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<BrandDetailSkeleton />}>
      <BrandDetails params={params} />
    </Suspense>
  );
}

async function BrandDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);
  if (!brand) notFound();

  const result = await queryProducts({ brand: brand.slug, pageSize: 24 });

  return (
    <>
      <JsonLd data={brandJsonLd(brand)} />
      <PageHero
        eyebrow={brand.nameEn}
        title={brand.name}
        description={`${brand.description} تخصص: ${brand.specialty}. تأسیس ${brand.founded}.`}
        breadcrumbs={breadcrumbTrail({ href: "/brands", label: "برندها" }, { label: brand.name })}
      />
      <section className="border-b border-[var(--line)] bg-[var(--surface)]">
        <Container className="py-10">
          <BrandLogo brand={brand} className="soft-card mx-auto max-w-xl rounded-[var(--radius-card)] py-10" priority />
        </Container>
      </section>
      <Container className="py-10">
        {result.items.length ? (
          <ProductGrid products={result.items} />
        ) : (
          <EmptyState title="محصولی از این برند موجود نیست" />
        )}
      </Container>
    </>
  );
}