import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { AccountView } from "@/components/account/account-view";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "حساب کاربری",
  "پروفایل، سبد خرید و علاقه‌مندی‌های شما در فروشگاه خورشید.",
  "/account",
  catalogImage.interior,
);

export default function AccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        title="حساب کاربری"
        description="سفارش، علاقه‌مندی و اطلاعات ورودتان را از یک‌جا مدیریت کنید."
        image={catalogImage.interior}
        imageAlt="فضای داخلی شوروم خورشید؛ حساب کاربری و پیگیری سفارش"
        breadcrumbs={breadcrumbTrail({ href: "/account", label: "حساب کاربری" })}
      />
      <Container className="pb-16 pt-8 sm:pb-20 sm:pt-10">
        <AccountView />
      </Container>
    </>
  );
}