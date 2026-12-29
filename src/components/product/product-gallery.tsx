"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { ImageLightbox } from "@/components/media/image-lightbox";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const SLIDE_MS = 4500;

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const list = images.length ? images : ["/images/stock/basin.jpg"];
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const pointerStart = useRef<{ x: number } | null>(null);
  const startedAt = useRef(0);
  const elapsedBeforePause = useRef(0);
  const multi = list.length > 1;

  const goTo = useCallback((next: number) => {
    setIndex((next + list.length) % list.length);
    setProgress(0);
    elapsedBeforePause.current = 0;
    startedAt.current = performance.now();
  }, [list.length]);

  useEffect(() => {
    if (!multi) return;
    startedAt.current = performance.now();
    elapsedBeforePause.current = 0;
    setProgress(0);
  }, [index, multi]);

  useEffect(() => {
    if (!multi) return;

    if (paused) {
      elapsedBeforePause.current += performance.now() - startedAt.current;
      return;
    }

    startedAt.current = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = elapsedBeforePause.current + (now - startedAt.current);
      const ratio = Math.min(1, elapsed / SLIDE_MS);
      setProgress(ratio);
      if (ratio >= 1) {
        elapsedBeforePause.current = 0;
        startedAt.current = now;
        setIndex((i) => (i + 1) % list.length);
        setProgress(0);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [list.length, multi, paused, index]);

  function onPointerDown(event: React.PointerEvent) {
    if (!multi) return;
    setPaused(true);
    pointerStart.current = { x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event: React.PointerEvent) {
    if (!multi) return;
    const start = pointerStart.current;
    pointerStart.current = null;
    window.setTimeout(() => setPaused(false), 400);
    if (!start) return;
    const delta = event.clientX - start.x;
    if (Math.abs(delta) < 40) {
      setLightboxOpen(true);
      return;
    }
    const rtl = document.documentElement.getAttribute("dir") === "rtl";
    const forward = delta < 0 ? 1 : -1;
    goTo(index + (rtl ? -forward : forward));
  }

  function openLightbox() {
    setPaused(true);
    setLightboxOpen(true);
  }

  return (
    <div
      className="product-gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={cn("product-gallery__stage", "product-gallery__stage--zoom")}
        aria-live="polite"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
          setPaused(false);
        }}
        style={{ touchAction: multi ? "pan-y pinch-zoom" : undefined }}
      >
        <Image
          key={list[index]}
          src={list[index]}
          alt={`${alt} — تصویر ${formatNumber(index + 1)}`}
          fill
          preload
          fetchPriority="high"
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 50vw"
          quality={90}
          decoding="async"
          className="object-cover object-center select-none"
          draggable={false}
        />

        <button
          type="button"
          className="product-gallery__zoom"
          aria-label="بزرگ‌نمایی تصویر"
          onClick={(event) => {
            event.stopPropagation();
            openLightbox();
          }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <ZoomIn className="size-4" aria-hidden />
        </button>

        {multi ? (
          <div className="product-gallery__progress" aria-label="پیمایش تصاویر">
            <div className="product-gallery__segments" role="tablist">
              {list.map((_, i) => {
                const fill = i < index ? 1 : i === index ? progress : 0;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`تصویر ${formatNumber(i + 1)}`}
                    onClick={() => goTo(i)}
                    className={cn("product-gallery__segment", i === index && "is-active")}
                  >
                    <span
                      className="product-gallery__segment-fill"
                      style={{ transform: `scaleX(${fill})` }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      <ImageLightbox
        open={lightboxOpen}
        onClose={() => {
          setLightboxOpen(false);
          setPaused(false);
        }}
        images={list}
        index={index}
        onIndexChange={goTo}
        alt={alt}
      />
    </div>
  );
}
