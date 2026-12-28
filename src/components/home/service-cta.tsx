import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionTitleChip } from "@/components/ui/section-title-chip";
import { AppImage } from "@/components/media/app-image";
import { catalogImage } from "@/lib/catalog-images";

export function ServiceCta() {
  return (
    <section className="py-10">
      <Container>
        <div className="soft-card relative overflow-hidden">
          <AppImage
            src={catalogImage.kitchen}
            alt="نصب تخصصی تجهیزات آشپزخانه"
            className="absolute inset-0"
            sizes="(max-width: 1280px) 100vw, 1200px"
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="relative grid gap-8 p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
            <div className="flex flex-col items-center text-center text-ivory md:items-start md:text-start">
              <SectionTitleChip
                variant="on-dark"
                size="lg"
                eyebrow="Installation Desk"
                title="نصاب خورشید، نه نصاب متفرقه"
                as="h2"
                className="section-title-chip--md-start [&_.section-title-chip__title--h2]:text-3xl sm:[&_.section-title-chip__title--h2]:text-4xl"
              />
              <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/85 sm:text-base md:mx-0">
                بعد از خرید شیر، روشویی، هود یا گاز، درخواست نصب ثبت کنید. زمان مراجعه را انتخاب می‌کنید و
                تکنسین مرتبط با همان محصول به محل ارسال می‌شود.
              </p>
            </div>
            <div className="flex flex-col justify-end gap-3 md:items-end">
              <Link href="/services">
                <Button size="lg">ثبت درخواست نصب</Button>
              </Link>
              <p className="text-xs text-ivory/60">پوشش تهران، کرج و شهرهای منتخب</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}