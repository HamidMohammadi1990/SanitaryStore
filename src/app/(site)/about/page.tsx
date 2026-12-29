import { PageHero } from "@/components/ui/page-hero";
import { AboutContent } from "@/components/about/about-content";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { SITE } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "درباره ما",
  description: `درباره فروشگاه ${SITE.name}: شوروم لوازم بهداشتی و آشپزخانه در ${SITE.address}، با مشاوره، فروش و نصب حرفه‌ای.`,
  path: "/about",
  image: catalogImage.interior,
  imageAlt: `درباره فروشگاه ${SITE.name} در ${SITE.address}`,
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="فروشگاه خورشید"
        description="شوروم تخصصی لوازم بهداشتی و تجهیزات آشپزخانه؛ با تمرکز روی انتخاب درست، نه فقط فروش."
        image={catalogImage.interior}
        imageAlt="فضای داخلی شوروم فروشگاه خورشید در مشکین دشت کرج"
        breadcrumbs={breadcrumbTrail({ href: "/about", label: "درباره ما" })}
      />
      <AboutContent />
    </>
  );
}