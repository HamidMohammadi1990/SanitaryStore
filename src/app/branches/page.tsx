import { PageHero } from "@/components/ui/page-hero";
import { BranchesDirectory } from "@/components/branches/branches-directory";
import { branches } from "@/data/branches";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "شعب و شوروم‌ها",
  description:
    "آدرس، ساعت کاری و خدمات شوروم‌های خورشید در کرج: مشکین‌دشت، محمدشهر و گوهردشت.",
  path: "/branches",
  image: catalogImage.hero,
  imageAlt: "شوروم شعب خورشید در کرج",
  keywords: ["شعبه خورشید کرج", "شوروم مشکین دشت", "شوروم گوهردشت"],
});

export default function BranchesPage() {
  return (
    <>
      <PageHero
        eyebrow="Showrooms"
        title="لیست شعب خورشید"
        description="سه شعبه در کرج برای دیدن شیرآلات، روشویی و تجهیزات آشپزخانه از نزدیک — مشکین‌دشت، محمدشهر و گوهردشت."
        image={catalogImage.hero}
        imageAlt="شوروم خورشید؛ شعب مشکین دشت، محمدشهر و گوهردشت"
        breadcrumbs={breadcrumbTrail({ href: "/branches", label: "شعب" })}
      />
      <BranchesDirectory branches={branches} />
    </>
  );
}
