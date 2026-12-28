import { PageLoader } from "@/components/ui/page-loader";
import { Container } from "@/components/ui/container";

export default function CartLoading() {
  return (
    <Container className="py-12">
      <PageLoader variant="default" compact />
    </Container>
  );
}