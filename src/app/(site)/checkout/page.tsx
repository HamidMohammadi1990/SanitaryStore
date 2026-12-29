import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CheckoutView } from "@/components/cart/checkout-view";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "تسویه حساب",
  "تکمیل سفارش شیرآلات و لوازم بهداشتی در فروشگاه خورشید.",
  "/checkout",
);

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="تسویه حساب"
        description="در این نسخه نمایشی پرداخت واقعی انجام نمی‌شود؛ فرم برای ارائه تجربه خرید کامل است."
        breadcrumbs={breadcrumbTrail({ href: "/cart", label: "سبد خرید" }, { label: "تسویه حساب" })}
      />
      <Container className="py-10">
        <CheckoutView />
      </Container>
    </>
  );
}
