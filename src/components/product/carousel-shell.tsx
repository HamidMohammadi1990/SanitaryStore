"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function CarouselShell({
  viewportRef,
  children,
  trackStyle,
  onPrev,
  onNext,
  canPrev,
  canNext,
  page,
  pageCount,
  className,
  viewportHandlers,
  trackClassName,
}: {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  children: ReactNode;
  trackStyle?: CSSProperties;
  trackClassName?: string;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  page: number;
  pageCount: number;
  className?: string;
  viewportHandlers?: {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerCancel: (e: PointerEvent<HTMLDivElement>) => void;
  };
}) {
  const dots = Math.max(1, pageCount);
  const showNav = canPrev || canNext;

  return (
    <div className={cn("product-carousel", className)}>
      <div className="product-carousel__frame">
        {showNav ? (
          <button
            type="button"
            disabled={!canPrev}
            onClick={onPrev}
            className="product-carousel__nav product-carousel__nav--start hidden sm:grid"
            aria-label="قبلی"
          >
            <ChevronRight className="size-5" strokeWidth={2} aria-hidden />
          </button>
        ) : null}

        <div ref={viewportRef} className="product-carousel__viewport" {...viewportHandlers}>
          <div className={cn("product-carousel__track flex gap-4", trackClassName)} style={trackStyle}>
            {children}
          </div>
        </div>

        {showNav ? (
          <button
            type="button"
            disabled={!canNext}
            onClick={onNext}
            className="product-carousel__nav product-carousel__nav--end hidden sm:grid"
            aria-label="بعدی"
          >
            <ChevronLeft className="size-5" strokeWidth={2} aria-hidden />
          </button>
        ) : null}
      </div>

      {dots > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="صفحه‌های اسلایدر">
          {Array.from({ length: dots }).map((_, index) => (
            <span
              key={index}
              role="presentation"
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === page ? "w-7 bg-gold" : "w-1.5 bg-[var(--line)]",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}