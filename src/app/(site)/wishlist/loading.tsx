import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { WishlistPageSkeleton } from "@/components/ui/page-skeleton";
import { catalogImage } from "@/lib/catalog-images";

export default function WishlistLoading() {
  return (
    <>
      <PageHero
        eyebrow="Wishlist"
        title="علاقه‌مندی‌ها"
        description="کالاهایی که ذخیره کرده‌اید."
        image={catalogImage.bathMod}
        imageAlt=""
      />
      <Container className="py-10 sm:py-12">
        <WishlistPageSkeleton />
      </Container>
    </>
  );
}