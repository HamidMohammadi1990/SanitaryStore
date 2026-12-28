import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Brand } from "@/models";
import { BrandLogo } from "@/components/brand/brand-logo";
import { cn } from "@/lib/cn";

export function ProductBrandStrip({
  brand,
  className,
}: {
  brand: Brand;
  className?: string;
}) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className={cn(
        "group inline-flex max-w-full items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface-2)]/60 px-3 py-2 transition hover:border-gold/40",
        className,
      )}
    >
      <BrandLogo
        brand={brand}
        layout="bare"
        className="h-6 w-auto max-w-[5rem] shrink-0 object-contain opacity-90 transition group-hover:opacity-100"
      />
      <span className="min-w-0 flex-1 sm:flex-none">
        <span className="block text-sm font-semibold leading-tight">{brand.name}</span>
        <span className="block truncate text-xs text-[var(--muted)]">{brand.specialty}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-gold-deep dark:text-gold-soft">
        برند
        <ArrowLeft className="size-3.5 transition group-hover:-translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}