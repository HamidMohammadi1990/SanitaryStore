import { BadgeCheck, Package, Sparkles } from "lucide-react";
import type { Brand } from "@/models";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BrandCard } from "@/components/brand/brand-card";
import { formatNumber } from "@/lib/format";

export function BrandsDirectory({ brands }: { brands: Brand[] }) {
  const featured = brands.filter((brand) => brand.featured);
  const rest = brands.filter((brand) => !brand.featured);
  const spotlight = featured[0];
  const featuredGrid = featured.slice(1);
  const productTotal = brands.reduce((sum, brand) => sum + brand.productCount, 0);

  return (
    <Container className="py-10 sm:py-12 lg:py-14">
      <div className="soft-card mb-10 grid grid-cols-3 gap-2 p-4 sm:mb-12 sm:gap-6 sm:p-6">
        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-start">
          <span className="grid size-9 place-items-center rounded-2xl bg-gold/15 text-gold-deep sm:size-11 dark:text-gold-soft">
            <Sparkles className="size-4 sm:size-5" aria-hidden />
          </span>
          <span>
            <span className="block text-lg font-semibold tabular-nums sm:text-2xl">{formatNumber(brands.length)}</span>
            <span className="text-[10px] leading-4 text-[var(--muted)] sm:text-xs">برند در فروشگاه</span>
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-start">
          <span className="grid size-9 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--muted)] sm:size-11">
            <Package className="size-4 sm:size-5" aria-hidden />
          </span>
          <span>
            <span className="block text-lg font-semibold tabular-nums sm:text-2xl">{formatNumber(productTotal)}</span>
            <span className="text-[10px] leading-4 text-[var(--muted)] sm:text-xs">محصول از این برندها</span>
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-start">
          <span className="grid size-9 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--muted)] sm:size-11">
            <BadgeCheck className="size-4 sm:size-5" aria-hidden />
          </span>
          <span>
            <span className="block text-lg font-semibold tabular-nums sm:text-2xl">{formatNumber(featured.length)}</span>
            <span className="text-[10px] leading-4 text-[var(--muted)] sm:text-xs">برند منتخب خورشید</span>
          </span>
        </div>
      </div>

      {spotlight ? (
        <section className="mb-14">
          <SectionHeading
            eyebrow="منتخب خورشید"
            title="همکاران اصلی فروشگاه"
            description="برندهایی که بیشترین سهم را در شوروم و خدمات نصب خورشید دارند."
            className="mb-8"
          />
          <BrandCard brand={spotlight} variant="featured" priority />
          {featuredGrid.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {featuredGrid.map((brand, index) => (
                <BrandCard key={brand.id} brand={brand} priority={index < 2} />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {rest.length ? (
        <section>
          <SectionHeading
            eyebrow="کاتالوگ کامل"
            title="سایر برندها"
            description="تکمیل‌کننده سرویس و آشپزخانه، با گارانتی رسمی همان برند."
            className="mb-8"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}
