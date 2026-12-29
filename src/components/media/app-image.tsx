"use client";

import { useState } from "react";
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
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-[var(--surface-2)]", className)}>
      {!loaded && !priority ? (
        <div className="skeleton-shimmer absolute inset-0 z-0" aria-hidden />
      ) : null}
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
        onLoad={() => setLoaded(true)}
        className={cn(
          "object-cover transition duration-700 ease-out",
          !loaded && !priority && "opacity-0",
          loaded && "opacity-100",
          imageClassName,
        )}
      />
    </div>
  );
}