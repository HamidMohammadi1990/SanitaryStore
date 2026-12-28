import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppImage } from "@/components/media/app-image";
import { formatNumber } from "@/lib/format";
import type { Category } from "@/models";

export type CategoryTreeNode = Category & { children: Category[] };

export function CategoryFamilySection({
  title,
  description,
  categories,
}: {
  title: string;
  description: string;
  categories: CategoryTreeNode[];
}) {
  if (!categories.length) return null;

  return (
    <section className="space-y-5">
      <div className="max-w-2xl">
        <h2 className="heading-display font-display text-2xl sm:text-3xl">{title}</h2>
        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{description}</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <li key={category.id}>
            <article className="soft-card soft-card-lift overflow-hidden">
              <Link href={`/categories/${category.slug}`} className="group block">
                <div className="relative aspect-[16/9] sm:aspect-[2.2/1]">
                  <AppImage
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0"
                    sizes="(max-width: 640px) 100vw, 480px"
                    imageClassName="transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                    <div className="flex items-end justify-between gap-2">
                      <h3 className="heading-display text-lg font-semibold">{category.name}</h3>
                      <span className="shrink-0 rounded-md bg-white/15 px-2 py-0.5 text-[10px] backdrop-blur-sm">
                        {formatNumber(category.productCount)} محصول
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 pt-3">
                  <p className="line-clamp-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                    {category.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold-deep dark:text-gold-soft">
                    مشاهده محصولات
                    <ArrowLeft className="size-3.5 transition group-hover:-translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
              {category.children.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 border-t border-[var(--line)] px-4 py-3">
                  <span className="w-full text-[10px] font-medium text-[var(--muted)]">انتخاب دقیق‌تر:</span>
                  {category.children.map((child) => (
                    <Link
                      key={child.id}
                      href={`/categories/${child.slug}`}
                      className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] transition hover:border-gold"
                    >
                      {child.name}
                      <span className="mr-1 opacity-60">({formatNumber(child.productCount)})</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}