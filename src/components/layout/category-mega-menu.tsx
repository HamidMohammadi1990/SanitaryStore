import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppImage } from "@/components/media/app-image";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Category } from "@/models";

export type CategoryTreeNode = Category & { children: Category[] };

export function CategoryMegaMenu({
  tree,
  onClose,
  className,
}: {
  tree: CategoryTreeNode[];
  onClose?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "soft-card w-[min(96vw,58rem)] p-5 shadow-[var(--shadow-hover)]",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-[var(--muted)]">دسته‌های محصول</p>
        <Link
          href="/categories"
          onClick={onClose}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gold-deep hover:underline dark:text-gold-soft"
        >
          همه دسته‌بندی‌ها
          <ArrowLeft className="size-3.5" aria-hidden />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {tree.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            onClick={onClose}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-[var(--line)] transition hover:border-gold/35"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <AppImage
                src={category.image}
                alt={category.name}
                className="absolute inset-0"
                sizes="200px"
                imageClassName="transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/92 via-ink/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-ivory">
                <p className="text-sm font-semibold leading-snug">{category.name}</p>
                <p className="mt-1 text-[10px] text-ivory/75">
                  {formatNumber(category.productCount)} محصول
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}