import { StoriesSection } from "@/components/stories/stories-section";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { BrandStrip } from "@/components/home/brand-strip";
import { ServiceCta } from "@/components/home/service-cta";
import { BlogPreview } from "@/components/home/blog-preview";
import { getFeaturedCategories } from "@/services/category.service";
import { getBrands } from "@/services/brand.service";
import { getLatestPosts } from "@/services/blog.service";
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
  const [categories, brands, posts] = await Promise.all([
    getFeaturedCategories(),
    getBrands(),
    getLatestPosts(3),
  ]);

  return (
    <>
      <StoriesSection />
      <CategoryShowcase categories={categories} />
      <BrandStrip brands={brands} />
      <ServiceCta />
      <BlogPreview posts={posts} />
    </>
  );
}