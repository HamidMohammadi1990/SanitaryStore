import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SITE } from "@/lib/constants";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AppImage } from "@/components/media/app-image";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "تماس با ما",
  description: `مشاوره خرید شیرآلات و روشویی، بازدید شوروم و تماس با ${SITE.name} در ${SITE.address}. تلفن ${SITE.phone}.`,
  path: "/contact",
  image: catalogImage.interior,
  imageAlt: "تماس با شوروم خورشید",
  keywords: ["تماس خورشید", "شوروم کرج", "مشاوره شیرآلات"],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="تماس با خورشید"
        description="برای مشاوره ابعاد روشویی، فینیش شیرآلات یا بازدید شوروم پیام بگذارید."
        image={catalogImage.interior}
        imageAlt="فضای داخلی شوروم خورشید برای مشاوره حضوری"
        breadcrumbs={breadcrumbTrail({ href: "/contact", label: "تماس با ما" })}
      />
      <Container className="grid gap-8 py-12 lg:grid-cols-2">
        <AppImage
          src={catalogImage.hero}
          alt="نمای شوروم خورشید در مشکین دشت کرج"
          className="min-h-72 rounded-2xl lg:min-h-full"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="text-sm leading-7">{SITE.address}</p>
            <p className="mt-4 font-semibold">
              <a href={`tel:${SITE.phoneRaw}`} className="hover:text-gold-deep dark:hover:text-gold-soft">
                {SITE.phone}
              </a>
            </p>
            {SITE.mobile !== SITE.phone ? (
              <p className="text-sm text-[var(--muted)]">
                <a href={`tel:${SITE.phoneRaw}`} className="hover:text-gold-deep dark:hover:text-gold-soft">
                  {SITE.mobile}
                </a>
              </p>
            ) : null}
            <p className="mt-2 text-sm">
              <a href={`mailto:${SITE.email}`} className="hover:text-gold-deep dark:hover:text-gold-soft">
                {SITE.email}
              </a>
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">{SITE.hours}</p>
            <Link href="/branches" className="mt-5 inline-block text-sm font-medium text-gold-deep dark:text-gold-soft">
              مشاهدهٔ همهٔ شعب
            </Link>
          </div>
          <form className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <div>
              <Label htmlFor="name">نام</Label>
              <Input id="name" name="name" required />
            </div>
            <div>
              <Label htmlFor="phone">موبایل</Label>
              <Input id="phone" name="phone" required />
            </div>
            <div>
              <Label htmlFor="message">پیام</Label>
              <Textarea id="message" name="message" required />
            </div>
            <Button type="submit">ارسال پیام</Button>
          </form>
        </div>
      </Container>
    </>
  );
}