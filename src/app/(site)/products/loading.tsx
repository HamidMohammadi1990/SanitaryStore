import { Container } from "@/components/ui/container";
import { CatalogPageSkeleton, HeroPageSkeleton } from "@/components/ui/page-skeleton";

export default function ProductsLoading() {
  return (
    <>
      <HeroPageSkeleton tall />
      <Container className="py-10">
        <CatalogPageSkeleton />
      </Container>
    </>
  );
}