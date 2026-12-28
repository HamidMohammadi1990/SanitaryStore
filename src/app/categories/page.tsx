import Link from "next/link";
import { Bath, ChefHat, Package } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCatalogSummary, getCategoryTree } from "@/services/category.service";
import { CATEGORY_FAMILIES } from "@/lib/category-catalog";
import { formatNumber } from "@/lib/format";
import { catalogImage } from "@/lib/catalog-images";
import { CategoryBentoCard } from "@/components/category/category-bento-card";
import { CategoryFamilySection } from "@/components/category/category-family-section";
import { cn } from "@/lib/cn";
import { breadcrumbTrail } from "@/lib/breadcrumbs";

import { collectionJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata = pageMetadata({
  title: "دسته‌بندی محصولات",
  description:
    "دسته‌بندی شیرآلات، روشویی، کابینت روشویی، فلاش تانک، سنگ توالت، دوش، هود، گاز و فر توکار در فروشگاه خورشید.",
  path: "/categories",
  image: catalogImage.bathLux,
  imageAlt: "دسته‌بندی محصولات بهداشتی و آشپزخانه خورشید",
});

export default async function CategoriesPage() {
  const [tree, summary] = await Promise.all([getCategoryTree(), getCatalogSummary()]);
  const treeById = new Map(tree.map((node) => [node.id, node]));
  const spotlight = tree.filter((c) => c.featured);

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: "دسته‌بندی محصولات خورشید",
          description:
            "دو مجموعهٔ سرویس و آشپزخانه؛ هر کدام با گروه‌های مشخص برای انتخاب سریع‌تر در بازسازی.",
          path: "/categories",
        })}
      />
      <PageHero
        eyebrow="Categories"
        title="دسته‌بندی محصولات خورشید"
        description="دو مجموعهٔ سرویس و آشپزخانه؛ هر کدام با گروه‌های مشخص برای انتخاب سریع‌تر در بازسازی."
        image={catalogImage.bathLux}
        imageAlt="نمای سرویس بهداشتی با روشویی و شیرآلات خورشید"
        breadcrumbs={breadcrumbTrail({ href: "/categories", label: "دسته‌بندی‌ها" })}
      />
      <Container className="py-10 sm:py-12">
        <div className="soft-card mb-10 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
                <Package className="size-5" />
              </span>
              <span>
                <span className="block text-2xl font-semibold tabular-nums">{formatNumber(summary.productTotal)}</span>
                <span className="text-xs text-[var(--muted)]">محصول در فروشگاه</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--muted)]">
                <Bath className="size-5" />
              </span>
              <span>
                <span className="block text-2xl font-semibold tabular-nums">{formatNumber(summary.familyCount)}</span>
                <span className="text-xs text-[var(--muted)]">مجموعه (سرویس و آشپزخانه)</span>
              </span>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--muted)]">
                <ChefHat className="size-5" />
              </span>
              <span>
                <span className="block text-2xl font-semibold tabular-nums">
                  {formatNumber(summary.specialtyGroupCount)}
                </span>
                <span className="text-xs text-[var(--muted)]">گروه کالا</span>
              </span>
            </div>
          </div>
          <Link
            href="/products"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-gold px-6 text-sm font-medium text-ink transition hover:bg-gold-soft"
          >
            ورود به فروشگاه
          </Link>
        </div>

        <SectionHeading
          eyebrow="پیشنهاد خورشید"
          title="دسته‌های پرطرفدار"
          description="محبوب‌ترین خانواده‌های کالا برای بازسازی سرویس و نوسازی آشپزخانه."
          className="mb-6"
        />
        <div className="mb-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {spotlight.map((category, index) => (
            <CategoryBentoCard
              key={category.id}
              category={category}
              featured={index === 0}
              className={cn(
                index === 0 && "col-span-2 row-span-2 min-h-52 sm:min-h-60 lg:min-h-[19rem]",
              )}
            />
          ))}
        </div>

        <SectionHeading
          eyebrow="فهرست کامل"
          title="بر اساس محل نصب و کاربرد"
          description="ابتدا مجموعه را انتخاب کنید؛ در صورت نیاز از برچسب‌های «انتخاب دقیق‌تر» برای نوع کالا استفاده کنید."
          className="mb-10"
        />
        <div className="space-y-14">
          {CATEGORY_FAMILIES.map((family) => {
            const nodes = family.categoryIds
              .map((id) => treeById.get(id))
              .filter((node): node is NonNullable<typeof node> => Boolean(node));
            return (
              <CategoryFamilySection
                key={family.id}
                title={family.title}
                description={family.description}
                categories={nodes}
              />
            );
          })}
        </div>
      </Container>
    </>
  );
}