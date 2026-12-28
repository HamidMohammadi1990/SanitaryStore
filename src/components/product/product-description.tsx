import Image from "next/image";
import type { Product } from "@/models/product";
import { FINISH_LABELS } from "@/lib/constants";
import { formatNumber } from "@/lib/format";

export function ProductDescription({ product }: { product: Product }) {
  const gallery = product.images.length ? product.images : ["/images/stock/basin.jpg"];
  const hero = gallery[0];
  const side = gallery[1] ?? gallery[0];
  const extras = gallery.slice(1, 3);
  const finishes = product.finishes
    .map((item) => FINISH_LABELS[item] ?? item)
    .join("، ");

  const highlights = [
    {
      title: "ساخت و دوام",
      body: `${product.name} با بدنهٔ مقاوم و استاندارد ساخت ${product.origin} تولید شده است. قطعات داخلی برای کارکرد روزمره در سرویس خانگی و پروژه‌های بازسازی انتخاب شده‌اند و ${formatNumber(product.warrantyMonths)} ماه گارانتی رسمی دارند.`,
    },
    {
      title: "نصب و نگهداری",
      body: "نصب روی روشویی یا محل پیش‌بینی‌شده در کاتالوگ انجام می‌شود. پس از اتصال شلنگ‌ها، هواده را باز کنید و نشتی را کنترل کنید. برای حفظ فینیش، از شویندهٔ اسیدی و سیم ظرفشویی استفاده نکنید؛ دستمال نرم و شویندهٔ ملایم کافی است.",
    },
    {
      title: "انتخاب فینیش",
      body: finishes
        ? `این مدل در فینیش‌های ${finishes} عرضه می‌شود تا با شیر دوش، آینه و یراق سرویس هماهنگ باشد. فینیش را هنگام افزودن به سبد انتخاب کنید؛ قیمت اعلام‌شده برای یک عدد است.`
        : "فینیش نهایی را هنگام خرید انتخاب کنید تا با بقیهٔ یراق سرویس یکدست باشد.",
    },
  ];

  return (
    <article className="product-copy">
      <div className="product-copy__hero">
        <div className="product-copy__copy">
          <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">
            معرفی محصول
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-[1.75rem]">
            {product.name}
          </h2>
          <p className="mt-4 text-sm leading-8 text-[var(--muted)] sm:text-[0.95rem]">
            {product.description}
          </p>
          <p className="mt-3 text-sm leading-8 text-[var(--muted)] sm:text-[0.95rem]">
            {product.shortDescription}. این انتخاب برای سرویس مستر، مهمان یا پروژهٔ بازسازی مناسب است؛ اگر به‌دنبال ظاهر مرتب، مصرف کنترل‌شده و خدمات پس از فروش مشخص هستید.
          </p>
        </div>
        <figure className="product-copy__figure">
          <Image
            src={hero}
            alt={`${product.name} — نمای اصلی`}
            fill
            loading="lazy"
            decoding="async"
            quality={85}
            sizes="(max-width: 768px) 100vw, 42vw"
            className="rounded-[inherit] object-cover object-center"
          />
        </figure>
      </div>

      {extras.length ? (
        <div className="product-copy__mosaic">
          {extras.map((src, i) => (
            <figure key={`${src}-${i}`} className="product-copy__tile">
              <Image
                src={src}
                alt={`${product.name} — نمای ${i + 2}`}
                fill
                loading="lazy"
                decoding="async"
                quality={75}
                sizes="(max-width: 640px) 50vw, 28vw"
                className="rounded-[inherit] object-cover object-center"
              />
            </figure>
          ))}
        </div>
      ) : null}

      <div className="product-copy__split">
        <figure className="product-copy__figure product-copy__figure--tall">
          <Image
            src={side}
            alt={`${product.name} — جزئیات محصول`}
            fill
            loading="lazy"
            decoding="async"
            quality={85}
            sizes="(max-width: 768px) 100vw, 38vw"
            className="rounded-[inherit] object-cover object-center"
          />
        </figure>
        <div className="space-y-6">
          {highlights.map((item) => (
            <section key={item.title}>
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-8 text-[var(--muted)]">{item.body}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
