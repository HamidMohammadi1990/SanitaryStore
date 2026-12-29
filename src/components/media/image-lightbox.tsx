"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";

export function ImageLightbox({
  open,
  onClose,
  images,
  index,
  onIndexChange,
  alt,
}: {
  open: boolean;
  onClose: () => void;
  images: string[];
  index: number;
  onIndexChange?: (index: number) => void;
  alt: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(index);
  const closeRef = useRef<HTMLButtonElement>(null);
  const multi = images.length > 1;
  const src = images[activeIndex] ?? images[0];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) setActiveIndex(index);
  }, [open, index]);

  const go = useCallback(
    (delta: number) => {
      if (!images.length) return;
      const next = (activeIndex + delta + images.length) % images.length;
      setActiveIndex(next);
      onIndexChange?.(next);
    },
    [activeIndex, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (!multi) return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, multi, onClose, open]);

  if (!mounted || !open || !src) return null;

  return createPortal(
    <div className="image-lightbox fixed inset-0 z-[140] flex flex-col">
      <button
        type="button"
        className="absolute inset-0 bg-ink/85 backdrop-blur-md"
        aria-label="بستن بزرگ‌نمایی"
        onClick={onClose}
      />
      <div className="image-lightbox__toolbar relative z-10 flex items-center justify-between gap-3 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6">
        <p className="text-sm font-medium text-white/90">
          {multi ? (
            <>
              تصویر {formatNumber(activeIndex + 1)} از {formatNumber(images.length)}
            </>
          ) : (
            "بزرگ‌نمایی"
          )}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
          aria-label="بستن"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
        {multi ? (
          <button
            type="button"
            onClick={() => go(1)}
            className="image-lightbox__nav absolute top-1/2 right-2 z-20 -translate-y-1/2 sm:right-4"
            aria-label="تصویر بعدی"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        ) : null}
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} — بزرگ‌نمایی`}
          className="image-lightbox__frame relative h-[min(78dvh,52rem)] w-full max-w-6xl"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            key={src}
            src={src}
            alt={`${alt} — تصویر ${formatNumber(activeIndex + 1)}`}
            fill
            sizes="100vw"
            quality={95}
            priority
            className="object-contain"
            draggable={false}
          />
        </div>
        {multi ? (
          <button
            type="button"
            onClick={() => go(-1)}
            className="image-lightbox__nav absolute top-1/2 left-2 z-20 -translate-y-1/2 sm:left-4"
            aria-label="تصویر قبلی"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
        ) : null}
      </div>
      {multi ? (
        <div className="relative z-10 flex justify-center gap-2 px-4 pb-4">
          {images.map((thumb, i) => (
            <button
              key={`${thumb}-${i}`}
              type="button"
              onClick={() => {
                setActiveIndex(i);
                onIndexChange?.(i);
              }}
              className={cn(
                "relative size-14 overflow-hidden rounded-lg border-2 transition sm:size-16",
                i === activeIndex ? "border-gold-soft" : "border-white/25 opacity-70 hover:opacity-100",
              )}
              aria-label={`نمایش تصویر ${formatNumber(i + 1)}`}
              aria-current={i === activeIndex}
            >
              <Image src={thumb} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>,
    document.body,
  );
}