import { cn } from "@/lib/cn";
import type { Brand } from "@/models";
import { getBrandImage } from "@/lib/brand-image";

export function BrandLogo({
  brand,
  className,
  priority,
  layout = "boxed",
}: {
  brand: Pick<Brand, "slug" | "image" | "name">;
  className?: string;
  priority?: boolean;
  /** boxed: پس‌زمینه برای صفحات داخلی | cover: پرکردن قاب کارت | bare: فقط خود لوگو */
  layout?: "boxed" | "cover" | "bare";
}) {
  const src = getBrandImage(brand);

  if (layout === "bare") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={brand.name}
        width={480}
        height={160}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("block h-auto w-full", className)}
      />
    );
  }

  if (layout === "cover") {
    return (
      <div className={cn("relative flex items-center justify-center overflow-hidden bg-ink", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`لوگوی ${brand.name}`}
          width={480}
          height={160}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-auto w-[88%] max-h-[72%] object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-[var(--surface-2)]",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`لوگوی ${brand.name}`}
        width={480}
        height={160}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-[78%] max-w-[280px] object-contain"
      />
    </div>
  );
}