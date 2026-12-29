import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CheckoutPageSkeleton } from "@/components/ui/page-skeleton";

export default function CheckoutLoading() {
  return (
    <>
      <PageHero eyebrow="Checkout" title="تسویه حساب" description="تکمیل اطلاعات سفارش." />
      <Container className="py-10">
        <CheckoutPageSkeleton />
      </Container>
    </>
  );
}