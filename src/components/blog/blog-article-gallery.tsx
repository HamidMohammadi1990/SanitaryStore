"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { AppImage } from "@/components/media/app-image";
import { ImageLightbox } from "@/components/media/image-lightbox";
import { cn } from "@/lib/cn";

export function BlogArticleGallery({ images, alt }: { images: string[]; alt: string }) {
  const list = images.length ? images : ["/images/stock/interior.jpg"];
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  function go(delta: number) {
    setActive((i) => (i + delta + list.length) % list.length);
  }

  return (
    <div className="soft-card overflow-hidden p-2 sm:p-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-[var(--surface-2)]">
        <AppImage
          src={list[active]}
          alt={alt}
          className="absolute inset-0"
          sizes="(max-width: 1024px) 100vw, 720px"
          priority
          quality={90}
        />
        <button
          type="button"
          className="absolute inset-0 z-[1] cursor-zoom-in bg-transparent"
          aria-label="بزرگ‌نمایی تصویر"
          onClick={() => setLightboxOpen(true)}
        />
        <button
          type="button"
          className="product-gallery__zoom"
          aria-label="بزرگ‌نمایی"
          onClick={() => setLightboxOpen(true)}
        >
          <ZoomIn className="size-4" aria-hidden />
        </button>
        {list.length > 1 ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                go(1);
              }}
              className="absolute top-1/2 right-3 z-[2] flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/45 text-white backdrop-blur-sm transition hover:bg-ink/60"
              aria-label="تصویر بعدی"
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                go(-1);
              }}
              className="absolute top-1/2 left-3 z-[2] flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/45 text-white backdrop-blur-sm transition hover:bg-ink/60"
              aria-label="تصویر قبلی"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 z-[2] flex -translate-x-1/2 gap-1.5">
              {list.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActive(i);
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === active ? "w-6 bg-gold-soft" : "w-1.5 bg-white/50",
                  )}
                  aria-label={`تصویر ${i + 1}`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
      {list.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
          {list.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition",
                active === index ? "border-gold" : "border-transparent opacity-75 hover:opacity-100",
              )}
            >
              <AppImage
                src={src}
                alt={`${alt} — تصویر ${index + 1}`}
                className="absolute inset-0"
                sizes="96px"
                quality={75}
              />
            </button>
          ))}
        </div>
      ) : null}

      <ImageLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={list}
        index={active}
        onIndexChange={setActive}
        alt={alt}
      />
    </div>
  );
}