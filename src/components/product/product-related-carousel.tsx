"use client";

import { LayoutGrid } from "lucide-react";
import type { Product } from "@/models/product";
import { ProductCard } from "@/components/product/product-card";
import { CarouselShell } from "@/components/product/carousel-shell";
import { useCarouselOffset } from "@/hooks/use-carousel-offset";

export function ProductRelatedCarousel({ products }: { products: Product[] }) {
  const {
    viewportRef,
    itemRef,
    slideWidth,
    canPrev,
    canNext,
    shift,
    page,
    pageCount,
    trackTransform,
    isDragging,
    viewportHandlers,
    onClickCaptureGuard,
  } = useCarouselOffset(products.length, 1, { fullWidthBelowPx: 640 });

  if (!products.length) return null;

  return (
    <section className="mt-16 border-t border-[var(--line)] pt-10 sm:mt-20">
      <header className="mx-auto mb-8 max-w-2xl text-center">
        <div className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-gold">
          <LayoutGrid className="size-5" aria-hidden />
        </div>
        <h2 className="heading-display font-display text-2xl font-semibold sm:text-3xl">محصولات مرتبط</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
          کالاهای نزدیک به همین دسته برای تکمیل سرویس.
        </p>
      </header>

      <CarouselShell
        viewportRef={viewportRef}
        canPrev={canPrev}
        canNext={canNext}
        onPrev={() => shift("prev")}
        onNext={() => shift("next")}
        page={page}
        pageCount={pageCount}
        viewportHandlers={viewportHandlers}
        trackClassName={isDragging ? "transition-none!" : undefined}
        trackStyle={{
          transform: trackTransform,
          transition: isDragging ? undefined : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            ref={index === 0 ? itemRef : undefined}
            className="shrink-0 sm:w-[17rem]"
            style={slideWidth ? { width: slideWidth } : undefined}
            onClickCapture={onClickCaptureGuard}
          >
            <ProductCard product={product} variant="compact" imageEager={index < 3} />
          </div>
        ))}
      </CarouselShell>
    </section>
  );
}