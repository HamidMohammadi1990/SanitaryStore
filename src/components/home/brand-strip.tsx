"use client";

import Link from "next/link";
import type { Brand } from "@/models";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BrandCard } from "@/components/brand/brand-card";
import { CarouselShell } from "@/components/product/carousel-shell";
import { useCarouselOffset } from "@/hooks/use-carousel-offset";

export function BrandStrip({ brands }: { brands: Brand[] }) {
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
  } = useCarouselOffset(brands.length, 1, { fullWidthBelowPx: 768 });

  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface-2)]/50 py-16">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="برندها"
            title="همکاران تجاری خورشید"
            description="شودر، داتیس، کن، سپهر و برندهای مکمل با گارانتی رسمی."
          />
          <Link
            href="/brands"
            className="hidden text-sm font-medium text-gold-deep underline-offset-4 hover:underline sm:block"
          >
            همه برندها
          </Link>
        </div>

        <div className="md:hidden">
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
            {brands.map((brand, index) => (
              <div
                key={brand.id}
                ref={index === 0 ? itemRef : undefined}
                className="shrink-0"
                style={slideWidth ? { width: slideWidth } : { width: "min(72vw, 12.5rem)" }}
                onClickCapture={onClickCaptureGuard}
              >
                <BrandCard brand={brand} variant="compact" priority={index < 4} />
              </div>
            ))}
          </CarouselShell>
          <p className="mt-4 text-center sm:hidden">
            <Link href="/brands" className="text-sm font-medium text-gold-deep underline-offset-4 hover:underline">
              صفحهٔ همه برندها
            </Link>
          </p>
        </div>

        <div className="hidden gap-3 sm:gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
          {brands.map((brand, index) => (
            <BrandCard key={brand.id} brand={brand} variant="compact" priority={index < 4} />
          ))}
        </div>
      </Container>
    </section>
  );
}