import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { WishlistView } from "@/components/product/wishlist-view";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "علاقه‌مندی‌ها",
  "محصولات ذخیره‌شده برای مقایسه یا خرید بعدی در فروشگاه خورشید.",
  "/wishlist",
  catalogImage.bathMod,
);

export default function WishlistPage() {
  return (
    <>
      <PageHero
        eyebrow="Wishlist"
        title="علاقه‌مندی‌ها"
        description="کالاهایی که برای مقایسه یا خرید بعدی ذخیره کرده‌اید."
        image={catalogImage.bathMod}
        imageAlt="سرویس مدرن با وان و شیرآلات خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/wishlist", label: "علاقه‌مندی‌ها" })}
      />
      <Container className="py-10 sm:py-12">
        <WishlistView />
      </Container>
    </>
  );
}
