import Image from "next/image";
import { cn } from "@/lib/cn";

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
}

export function AppImage({
  src,
  alt,
  className,
  imageClassName,
  priority,
  sizes = "(max-width: 768px) 100vw, 33vw",
  quality = 85,
}: AppImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-[var(--surface-2)]", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        preload={priority}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        quality={quality}
        sizes={sizes}
        decoding="async"
        className={cn(
          "object-cover transition duration-700 ease-out",
          imageClassName,
        )}
      />
    </div>
  );
}