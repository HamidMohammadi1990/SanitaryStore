import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CheckoutPageSkeleton } from "@/components/ui/page-skeleton";
import { catalogImage } from "@/lib/catalog-images";

export default function CheckoutLoading() {
  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="تسویه حساب"
        description="آدرس، زمان تحویل و جزئیات سفارش را تکمیل کنید تا خرید شما در خورشید ثبت شود."
        image={catalogImage.bathLux}
        imageAlt="سرویس بهداشتی لوکس با شیرآلات و روشویی — تکمیل سفارش در خورشید"
      />
      <Container className="py-10">
        <CheckoutPageSkeleton />
      </Container>
    </>
  );
}