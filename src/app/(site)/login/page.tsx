import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginPageForm } from "@/components/auth/login-form";
import { catalogImage } from "@/lib/catalog-images";
import { PageLoader } from "@/components/ui/page-loader";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "ورود",
  "ورود به حساب کاربری فروشگاه خورشید برای پیگیری سفارش و علاقه‌مندی‌ها.",
  "/login",
  catalogImage.bathLux,
);

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Sign in"
      title="ورود به خورشید"
      description="با موبایل وارد شوید تا سفارش، علاقه‌مندی‌ها و پیگیری خرید در دسترس باشد."
      image={catalogImage.bathLux}
      imageAlt="حمام لوکس با شیرآلات و روشویی خورشید"
      quote="خانه‌ای که جزئیاتش درست انتخاب شده، همیشه می‌درخشد."
    >
      <Suspense fallback={<PageLoader compact />}>
        <LoginPageForm />
      </Suspense>
    </AuthShell>
  );
}
