import Link from "next/link";
import type { Category } from "@/models";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { AppImage } from "@/components/media/app-image";

export function CategoryShowcase({ categories }: { categories: Category[] }) {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="دسته‌بندی‌ها"
          title="از سرویس تا آشپزخانه"
          description="مجموعه کامل لوازم بهداشتی و تجهیزات توکار، با زیرشاخه‌های دقیق برای انتخاب سریع‌تر."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className={`soft-card soft-card-lift group relative overflow-hidden ${index === 0 ? "md:col-span-2 md:row-span-2 min-h-72" : "min-h-44"}`}
            >
              <AppImage
                src={category.image}
                alt={category.name}
                className="absolute inset-0"
                sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                priority={index === 0}
                eager={index > 0 && index < 4}
                imageClassName="group-hover:scale-105 duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-5">
                <h3 className="heading-display text-lg">{category.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-ivory/80">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}