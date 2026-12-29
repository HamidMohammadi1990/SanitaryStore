import { Container } from "@/components/ui/container";
import { CatalogPageSkeleton, HeroPageSkeleton } from "@/components/ui/page-skeleton";

export default function CategoryLoading() {
  return (
    <>
      <HeroPageSkeleton />
      <Container className="py-10">
        <CatalogPageSkeleton />
      </Container>
    </>
  );
}