import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Brand } from "@/models";
import { formatNumber } from "@/lib/format";
import { BrandLogo } from "./brand-logo";
import { cn } from "@/lib/cn";

function BrandFacts({ brand }: { brand: Brand }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5">
      <li className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-[var(--muted)]">
        {brand.specialty}
      </li>
      <li className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-[var(--muted)]">
        تأسیس {formatNumber(brand.founded)}
      </li>
      <li className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-[var(--muted)]">
        {formatNumber(brand.productCount)} محصول
      </li>
    </ul>
  );
}

export function BrandCard({
  brand,
  variant = "grid",
  priority = false,
}: {
  brand: Brand;
  variant?: "grid" | "compact" | "featured";
  priority?: boolean;
}) {
  if (variant === "compact") {
    return (
      <Link
        href={`/brands/${brand.slug}`}
        aria-label={brand.name}
        className="group block overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)]"
      >
        <BrandLogo
          brand={brand}
          layout="bare"
          priority={priority}
          className="transition duration-500 group-hover:scale-[1.02]"
        />
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link
        href={`/brands/${brand.slug}`}
        className="group grid overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
      >
        <BrandLogo
          brand={brand}
          layout="cover"
          priority={priority}
          className="min-h-52 lg:min-h-[17.5rem]"
        />
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-deep uppercase dark:text-gold-soft">
              {brand.nameEn}
            </p>
            {brand.featured ? (
              <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-medium text-gold-deep dark:text-gold-soft">
                منتخب خورشید
              </span>
            ) : null}
          </div>
          <h2 className="heading-display mt-2 text-2xl font-semibold sm:text-3xl">{brand.name}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">{brand.description}</p>
          <BrandFacts brand={brand} />
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-deep transition group-hover:gap-2.5 dark:text-gold-soft">
            مشاهده محصولات
            <ArrowLeft className="size-4" aria-hidden />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/brands/${brand.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-soft)] transition duration-300",
        "hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-[var(--shadow-hover)]",
      )}
    >
      <BrandLogo brand={brand} layout="cover" priority={priority} className="aspect-[2.35/1]" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase dark:text-gold-soft">
          {brand.nameEn}
        </p>
        <h2 className="heading-display mt-1.5 text-xl font-semibold">{brand.name}</h2>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-[var(--muted)]">{brand.description}</p>
        <BrandFacts brand={brand} />
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-gold-deep dark:text-gold-soft">
          مشاهده محصولات
          <ArrowLeft className="size-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
