import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CartPageSkeleton } from "@/components/ui/page-skeleton";
import { catalogImage } from "@/lib/catalog-images";

export default function CartLoading() {
  return (
    <>
      <PageHero
        eyebrow="Cart"
        title="سبد خرید"
        description="محصولات انتخاب‌شده را بررسی کنید."
        image={catalogImage.hero}
        imageAlt=""
      />
      <Container className="py-10">
        <CartPageSkeleton />
      </Container>
    </>
  );
}