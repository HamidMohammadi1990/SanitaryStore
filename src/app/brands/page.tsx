import { PageHero } from "@/components/ui/page-hero";
import { getBrands } from "@/services/brand.service";
import { BrandsDirectory } from "@/components/brand/brands-directory";
import { defaultBrandsHero } from "@/lib/brand-image";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { collectionJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata = pageMetadata({
  title: "برندهای شیرآلات و آشپزخانه",
  description:
    "شودر، داتیس، کن، سپهر، راسان و برندهای مکمل با گارانتی رسمی در فروشگاه خورشید.",
  path: "/brands",
  image: defaultBrandsHero,
  imageAlt: "برندهای همکار فروشگاه خورشید",
});

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: "برندهای خورشید",
          description: "شودر، داتیس، کن، سپهر و برندهای مکمل با گارانتی رسمی و خدمات نصب.",
          path: "/brands",
        })}
      />
      <PageHero
        eyebrow="Brands"
        title="برندهای خورشید"
        description="شودر، داتیس، کن، سپهر و برندهای مکمل با گارانتی رسمی و خدمات نصب."
        image={defaultBrandsHero}
        imageAlt="نمای داخلی شوروم و برندهای همکار خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/brands", label: "برندها" })}
      />
      <BrandsDirectory brands={brands} />
    </>
  );
}
