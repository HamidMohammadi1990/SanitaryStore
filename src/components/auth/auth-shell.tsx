import type { ReactNode } from "react";
import { AppImage } from "@/components/media/app-image";

export function AuthShell({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  quote,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  quote: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100dvh-4.25rem)] lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-2">
      <aside className="relative isolate min-h-[16.5rem] overflow-hidden sm:min-h-[20rem] lg:min-h-full">
        <AppImage
          src={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/88 via-ink/45 to-ink/20 lg:bg-linear-to-l lg:from-ink/80 lg:via-ink/35 lg:to-ink/15" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8 lg:end-auto lg:start-10 lg:bottom-12 lg:left-auto lg:right-10 lg:max-w-md lg:p-0">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-gold-soft uppercase">{eyebrow}</p>
          <p className="heading-display mt-3 text-2xl font-semibold leading-10 sm:text-3xl">{quote}</p>
          <p className="mt-3 text-sm leading-7 text-ivory/80">فروشگاه تخصصی شیرآلات و لوازم بهداشتی خورشید</p>
        </div>
      </aside>

      <div className="flex items-center justify-center bg-[var(--background)] px-5 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-[26rem]">
          <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">{eyebrow}</p>
          <h1 className="heading-display mt-2 text-3xl font-semibold sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
