import { PageLoader } from "@/components/ui/page-loader";
import { Container } from "@/components/ui/container";

export default function WishlistLoading() {
  return (
    <Container className="py-12">
      <PageLoader variant="products" compact />
    </Container>
  );
}