import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CartView } from "@/components/cart/cart-view";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "سبد خرید",
  "بررسی محصولات انتخاب‌شده در سبد خرید فروشگاه خورشید.",
  "/cart",
  catalogImage.hero,
);

export default function CartPage() {
  return (
    <>
      <PageHero
        eyebrow="Cart"
        title="سبد خرید"
        description="محصولات انتخاب‌شده را بررسی کنید و برای تسویه آماده شوید."
        image={catalogImage.hero}
        imageAlt="سرویس بهداشتی با شیرآلات و روشویی خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/cart", label: "سبد خرید" })}
      />
      <Container className="py-10">
        <CartView />
      </Container>
    </>
  );
}
