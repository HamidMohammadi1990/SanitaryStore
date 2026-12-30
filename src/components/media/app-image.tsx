import Image from "next/image";
import { cn } from "@/lib/cn";

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  /** لینک preload در head — فقط برای LCP (مثلاً یک هیرو) */
  priority?: boolean;
  /** بدون lazy؛ برای چند تصویر اول صفحه بدون preload اضافی */
  eager?: boolean;
  sizes?: string;
  quality?: number;
}

export function AppImage({
  src,
  alt,
  className,
  imageClassName,
  priority,
  eager,
  sizes = "(max-width: 768px) 100vw, 33vw",
  quality = 85,
}: AppImageProps) {
  const loadSoon = Boolean(priority || eager);

  return (
    <div className={cn("relative overflow-hidden bg-[var(--surface-2)]", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        preload={priority}
        fetchPriority={loadSoon ? "high" : "auto"}
        loading={loadSoon ? "eager" : "lazy"}
        quality={quality}
        sizes={sizes}
        decoding="async"
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}