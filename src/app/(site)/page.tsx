import { Hero } from "@/components/home/hero";
import { StoriesSection } from "@/components/stories/stories-section";
import { TrustBar } from "@/components/home/trust-bar";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { BrandStrip } from "@/components/home/brand-strip";
import { ServiceCta } from "@/components/home/service-cta";
import { BlogPreview } from "@/components/home/blog-preview";
import { ProductGrid } from "@/components/product/product-grid";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedCategories } from "@/services/category.service";
import { getFeaturedBrands } from "@/services/brand.service";
import { getFeaturedProducts } from "@/services/product.service";
import { getLatestPosts } from "@/services/blog.service";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { catalogImage } from "@/lib/catalog-images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${SITE.name} | ${SITE.tagline}`,
  description: SITE.description,
  path: "/",
  image: catalogImage.hero,
  imageAlt: `شوروم ${SITE.name}؛ شیرآلات، روشویی و تجهیزات آشپزخانه`,
  absoluteTitle: true,
});

export default async function HomePage() {
  const [categories, brands, products, posts] = await Promise.all([
    getFeaturedCategories(),
    getFeaturedBrands(),
    getFeaturedProducts(),
    getLatestPosts(3),
  ]);

  return (
    <>
      <Hero />
      <StoriesSection />
      <TrustBar />
      <CategoryShowcase categories={categories} />
      <section className="bg-[var(--surface)] py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <SectionHeading
              eyebrow="منتخب خورشید"
              title="پرفروش‌های فروشگاه"
              description="شیرآلات، روشویی و تجهیزات آشپزخانه که بیشتر انتخاب می‌شوند."
            />
            <Link
              href="/products"
              className="hidden text-sm font-medium text-gold-deep underline-offset-4 hover:underline sm:block"
            >
              همه محصولات
            </Link>
          </div>
          <ProductGrid products={products} eagerImages={6} />
        </Container>
      </section>
      <BrandStrip brands={brands} />
      <ServiceCta />
      <BlogPreview posts={posts} />
    </>
  );
}
