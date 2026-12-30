import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CheckoutView } from "@/components/cart/checkout-view";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "تسویه حساب",
  "تکمیل سفارش شیرآلات و لوازم بهداشتی در فروشگاه خورشید.",
  "/checkout",
  catalogImage.bathLux,
);

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="تسویه حساب"
        description="آدرس، زمان تحویل و جزئیات سفارش را تکمیل کنید تا خرید شما در خورشید ثبت شود."
        image={catalogImage.bathLux}
        imageAlt="سرویس بهداشتی لوکس با شیرآلات و روشویی — تکمیل سفارش در خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/cart", label: "سبد خرید" }, { label: "تسویه حساب" })}
      />
      <Container className="py-10">
        <CheckoutView />
      </Container>
    </>
  );
}
