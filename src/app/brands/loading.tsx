import { HeroPageSkeleton, BrandsGridSkeleton } from "@/components/ui/page-skeleton";

export default function BrandsLoading() {
  return (
    <>
      <HeroPageSkeleton />
      <BrandsGridSkeleton />
    </>
  );
}