import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { catalogImage } from "@/lib/catalog-images";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "ثبت‌نام",
  "عضویت در فروشگاه خورشید برای ذخیره علاقه‌مندی‌ها و پیگیری سفارش.",
  "/register",
  catalogImage.kitchen,
);

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Join us"
      title="عضویت در خورشید"
      description="حساب بسازید تا لیست علاقه‌مندی، سبد خرید و پیگیری سفارش‌هایتان یکجا بماند."
      image={catalogImage.kitchen}
      imageAlt="آشپزخانه مدرن با گاز و شیر ظرفشویی خورشید"
      quote="از شوروم تا نصب؛ مسیر خرید شیرآلات را ساده شروع کنید."
    >
      <RegisterForm />
    </AuthShell>
  );
}
