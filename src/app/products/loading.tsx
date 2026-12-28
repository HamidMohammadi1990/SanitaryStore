import { PageHero } from "@/components/ui/page-hero";
import { CatalogPageSkeleton } from "@/components/ui/page-skeleton";

export default function ProductsLoading() {
  return (
    <>
      <PageHero eyebrow="Shop" title="فروشگاه خورشید" description="در حال بارگذاری کاتالوگ…" />
      <CatalogPageSkeleton />
    </>
  );
}