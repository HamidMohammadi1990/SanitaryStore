import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { AccountView } from "@/components/account/account-view";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "حساب کاربری",
  "مدیریت حساب، سفارش و علاقه‌مندی‌ها در فروشگاه خورشید.",
  "/account",
  catalogImage.interior,
);

export default function AccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        title="حساب کاربری"
        description="ورود، ثبت‌نام و پیگیری سفارش از همین‌جا انجام می‌شود."
        image={catalogImage.interior}
        imageAlt="فضای داخلی شوروم خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/account", label: "حساب کاربری" })}
      />
      <Container className="py-10 sm:py-12">
        <AccountView />
      </Container>
    </>
  );
}
