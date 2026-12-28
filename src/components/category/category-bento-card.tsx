import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Category } from "@/models";
import { AppImage } from "@/components/media/app-image";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";

export function CategoryBentoCard({
  category,
  featured,
  className,
}: {
  category: Category;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        "soft-card soft-card-lift group relative min-h-44 overflow-hidden",
        featured && "min-h-56 sm:min-h-64",
        className,
      )}
    >
      <AppImage
        src={category.image}
        alt={category.name}
        className="absolute inset-0"
        sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
        imageClassName="transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/35 to-ink/10" />
      <div className={cn("absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-5", featured && "sm:p-6")}>
        <p className="text-[11px] font-medium text-gold-soft">{formatNumber(category.productCount)} محصول</p>
        <h2 className={cn("heading-display mt-1 font-display leading-snug", featured ? "text-2xl sm:text-3xl" : "text-lg")}>
          {category.name}
        </h2>
        {featured ? (
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-ivory/85 sm:text-sm">{category.description}</p>
        ) : null}
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold-soft opacity-0 transition group-hover:opacity-100">
          ورود به دسته
          <ArrowLeft className="size-3.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}