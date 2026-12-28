import { HeroPageSkeleton, ProductGridSkeleton } from "@/components/ui/page-skeleton";
import { Container } from "@/components/ui/container";

export default function CategoryLoading() {
  return (
    <>
      <HeroPageSkeleton />
      <Container className="py-10">
        <ProductGridSkeleton count={8} />
      </Container>
    </>
  );
}