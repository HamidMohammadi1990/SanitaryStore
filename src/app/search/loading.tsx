import { PageLoader } from "@/components/ui/page-loader";
import { ProductGridSkeleton } from "@/components/ui/page-skeleton";
import { Container } from "@/components/ui/container";

export default function SearchLoading() {
  return (
    <Container className="py-12">
      <PageLoader variant="search" compact />
      <div className="mt-8">
        <ProductGridSkeleton count={4} />
      </div>
    </Container>
  );
}