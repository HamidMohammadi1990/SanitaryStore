import dynamic from "next/dynamic";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { InstallationFormSkeleton } from "@/components/ui/page-skeleton";

const InstallationForm = dynamic(
  () =>
    import("@/components/service/installation-form").then((mod) => ({
      default: mod.InstallationForm,
    })),
  { loading: () => <InstallationFormSkeleton /> },
);
import { ServiceHowItWorks } from "@/components/service/service-how-it-works";
import { getServicePackages } from "@/services/installation.service";
import { formatPrice } from "@/lib/format";
import { AppImage } from "@/components/media/app-image";
import { catalogImage } from "@/lib/catalog-images";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "خدمات نصب شیرآلات و آشپزخانه",
  description:
    "نصب تخصصی شیرآلات، روشویی، فلاش تانک، هود، گاز رومیزی و فر توکار توسط نصاب خورشید در تهران، کرج و شهرهای منتخب.",
  path: "/services",
  image: catalogImage.kitchen,
  imageAlt: "نصب تخصصی تجهیزات آشپزخانه خورشید",
  keywords: ["نصب شیرآلات", "نصاب هود", "نصب فلاش تانک توکار"],
});

export default async function ServicesPage() {
  const packages = await getServicePackages();

  return (
    <>
      <PageHero
        eyebrow="Installation"
        title="خدمات نصب خورشید"
        description="بعد از خرید، درخواست بدهید تا نصاب مجموعه برای شیرآلات، روشویی، فلاش تانک، هود، گاز و فر اعزام شود."
        image={catalogImage.kitchen}
        imageAlt="آشپزخانه با هود و گاز؛ خدمات نصب تخصصی خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/services", label: "خدمات نصب" })}
      />

      <Container className="py-12">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">بسته‌های نصب</h2>
            <p className="mt-2 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-gold-deep dark:text-gold-soft">
              Service packages
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
            هزینهٔ نهایی پس از تأیید نوع کار و شرایط محل ممکن است کمی متفاوت باشد؛ قبل از اعزام نصاب
            هماهنگ می‌شود.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.id}
              className="soft-card group flex flex-col overflow-hidden transition hover:border-gold/30"
            >
              <AppImage
                src={item.image}
                alt={item.title}
                className="h-44"
                sizes="(max-width: 1024px) 100vw, 33vw"
                imageClassName="transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
                <p className="mt-4 text-xs font-medium text-gold-deep dark:text-gold-soft">
                  از {formatPrice(item.priceFrom)} · {item.duration}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-sm">
                  {item.includes.map((line) => (
                    <li key={line} className="flex gap-2 text-[var(--muted)]">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <section className="border-t border-[var(--line)] bg-[var(--surface-2)]/35">
        <Container className="grid gap-10 py-14 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-12">
          <ServiceHowItWorks className="order-2 lg:order-1" />
          <div className="order-1 lg:sticky lg:top-24 lg:order-2">
            <InstallationForm packages={packages} />
          </div>
        </Container>
      </section>
    </>
  );
}