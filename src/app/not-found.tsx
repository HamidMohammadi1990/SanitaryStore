import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "صفحه پیدا نشد",
  "این صفحه در فروشگاه خورشید وجود ندارد؛ از فروشگاه یا صفحه اصلی ادامه دهید.",
  "/404",
);

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs tracking-[0.3em] text-gold-deep uppercase">404</p>
      <h1 className="mt-3 font-display text-5xl">این صفحه پیدا نشد</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">شاید محصول جابه‌جا شده یا لینک قدیمی است.</p>
      <Link href="/" className="mt-8 inline-block">
        <Button>بازگشت به خورشید</Button>
      </Link>
    </Container>
  );
}
