import { Container } from "./container";
import { AppImage } from "@/components/media/app-image";
import { cn } from "@/lib/cn";
import { SectionTitleChip } from "@/components/ui/section-title-chip";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { breadcrumbTrail, type BreadcrumbItem } from "@/lib/breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  /** اگر undefined باشد: خانه + عنوان صفحه. با `false` مخفی می‌شود. */
  breadcrumbs?: BreadcrumbItem[] | false;
}) {
  const trail =
    breadcrumbs === false ? null : (breadcrumbs ?? breadcrumbTrail({ label: title }));

  if (image) {
    return (
      <section className="relative min-h-[18rem] sm:min-h-[22rem]">
        <AppImage
          src={image}
          alt={imageAlt ?? title}
          className="absolute inset-0"
          sizes="100vw"
          priority
        />
        <div className="hero-scrim absolute inset-0" />
        <Container className="relative flex min-h-[18rem] flex-col py-6 sm:min-h-[22rem] sm:py-8">
          {trail ? (
            <Breadcrumbs items={trail} variant="on-dark" align="center" className="mb-6 sm:mb-8" />
          ) : null}
          <div className="mt-auto flex flex-col items-center pb-4 text-center text-ivory sm:pb-6">
            <SectionTitleChip eyebrow={eyebrow} title={title} as="h1" variant="on-dark" size="lg" />
            {description ? (
              <p className="mt-4 max-w-2xl text-sm leading-7 text-ivory/88 sm:mt-5 sm:text-base">{description}</p>
            ) : null}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="grain border-b border-[var(--line)] bg-[var(--surface)]">
      <Container className={cn("flex flex-col items-center py-10 sm:py-14")}>
        {trail ? <Breadcrumbs items={trail} align="center" className="mb-7 sm:mb-8" /> : null}
        <SectionTitleChip eyebrow={eyebrow} title={title} as="h1" size="lg" />
        {description ? (
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:mt-5 sm:text-base">{description}</p>
        ) : null}
      </Container>
    </section>
  );
}