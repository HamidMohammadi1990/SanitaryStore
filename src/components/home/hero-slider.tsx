"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionTitleChip } from "@/components/ui/section-title-chip";
import { heroSlides } from "@/data/hero-slides";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 6500;
const FADE_MS = 900;

function HeroSliderControls({
  index,
  paused,
  onTogglePause,
  onPrev,
  onNext,
  onGoTo,
  showDots,
  className,
}: {
  index: number;
  paused: boolean;
  onTogglePause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (i: number) => void;
  showDots?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full items-center justify-between gap-4", className)}>
      {showDots ? (
        <div className="flex items-center gap-1" role="tablist" aria-label="اسلایدها">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => onGoTo(i)}
              className="grid size-11 shrink-0 place-items-center rounded-full"
              aria-label={`اسلاید ${i + 1}`}
            >
              <span
                aria-hidden
                className={cn(
                  "block h-1.5 rounded-full transition-all",
                  i === index ? "w-8 bg-gold-soft" : "w-1.5 bg-white/40",
                )}
              />
            </button>
          ))}
        </div>
      ) : (
        <span className="hidden sm:block" />
      )}

      <div className={cn("flex items-center gap-2", !showDots && "ms-auto")}>
        <button
          type="button"
          onClick={onTogglePause}
          className="grid size-10 place-items-center rounded-full border border-white/20 bg-ink/30 text-ivory backdrop-blur-md transition-colors hover:border-gold-soft hover:text-gold-soft"
          aria-label={paused ? "ادامه اسلایدر" : "توقف اسلایدر"}
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
        <button
          type="button"
          onClick={onPrev}
          className="grid size-10 place-items-center rounded-full border border-white/20 bg-ink/30 text-ivory backdrop-blur-md transition-colors hover:border-gold-soft hover:text-gold-soft"
          aria-label="اسلاید قبلی"
        >
          <ChevronRight className="size-5" />
        </button>
        <button
          type="button"
          onClick={onNext}
          className="grid size-10 place-items-center rounded-full border border-white/20 bg-ink/30 text-ivory backdrop-blur-md transition-colors hover:border-gold-soft hover:text-gold-soft"
          aria-label="اسلاید بعدی"
        >
          <ChevronLeft className="size-5" />
        </button>
      </div>
    </div>
  );
}

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));
  const touchStart = useRef<number | null>(null);
  const reducedMotion = useRef(false);
  const count = heroSlides.length;
  const active = heroSlides[index];

  useEffect(() => {
    setLoaded((prev) => {
      if (prev.has(index)) return prev;
      const nextSet = new Set(prev);
      nextSet.add(index);
      return nextSet;
    });
  }, [index]);

  const goTo = useCallback(
    (next: number) => {
      setProgress(0);
      setIndex((next + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;

    const started = performance.now();
    let advanced = false;

    const id = window.setInterval(() => {
      if (advanced) return;

      const elapsed = performance.now() - started;
      const pct = Math.min(100, (elapsed / INTERVAL_MS) * 100);
      setProgress(pct);

      if (elapsed >= INTERVAL_MS) {
        advanced = true;
        setProgress(0);
        setIndex((i) => (i + 1) % count);
      }
    }, 80);

    return () => clearInterval(id);
  }, [paused, index, count]);

  function onTouchStart(clientX: number) {
    touchStart.current = clientX;
  }

  function onTouchEnd(clientX: number) {
    if (touchStart.current === null) return;
    const delta = clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0) prev();
    else next();
  }

  return (
    <section
      className="relative min-h-[min(82vh,44rem)] overflow-hidden lg:min-h-[88vh]"
      aria-roledescription="carousel"
      aria-label="اسلایدر معرفی خورشید"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => onTouchStart(e.changedTouches[0].clientX)}
      onTouchEnd={(e) => onTouchEnd(e.changedTouches[0].clientX)}
    >
      {heroSlides.map((slide, i) => {
        const isActive = i === index;
        if (!loaded.has(i)) return null;
        return (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity ease-out",
              isActive ? "z-0 opacity-100" : "z-0 pointer-events-none opacity-0",
            )}
            style={{ transitionDuration: `${FADE_MS}ms` }}
            aria-hidden={!isActive}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              loading={i === 0 ? "eager" : "lazy"}
              quality={75}
              sizes="100vw"
              decoding="async"
              className={cn("object-cover", isActive && "hero-ken-burn")}
            />
          </div>
        );
      })}

      <div className="hero-overlay absolute inset-0 z-10" />

      <div className="absolute inset-x-0 top-28 z-20 hidden justify-center sm:flex">
        <div className="flex gap-2 rounded-full border border-white/15 bg-ink/25 p-1.5 backdrop-blur-md">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              className={cn(
                "relative overflow-hidden rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors",
                i === index ? "bg-white/15 text-ivory" : "text-ivory/65 hover:text-ivory",
              )}
              aria-label={`اسلاید ${i + 1}: ${slide.highlight}`}
              aria-current={i === index ? "true" : undefined}
            >
              <span className="relative z-10">{slide.eyebrow.split(" ")[0]}</span>
              {i === index && !paused && !reducedMotion.current ? (
                <span
                  className="absolute inset-y-0 start-0 bg-gold/35 transition-[width] duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                  aria-hidden
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <Container className="relative z-20 flex min-h-[min(82vh,44rem)] flex-col justify-end pb-10 pt-28 text-ivory sm:pb-28 lg:min-h-[88vh] lg:pb-32">
        <div key={active.id} className="hero-slide-copy mx-auto w-full max-w-5xl text-center">
          <SectionTitleChip
            variant="on-dark"
            size="lg"
            eyebrow={active.eyebrow}
            as="h1"
            title={
              <>
                {active.title}
                <br />
                <span className="text-gold-soft">{active.highlight}</span>
              </>
            }
            className="[&_.section-title-chip__title--h1]:text-[clamp(1.75rem,6vw,3.5rem)] [&_.section-title-chip__title--h1]:leading-[1.12] sm:[&_.section-title-chip__title--h1]:text-6xl lg:[&_.section-title-chip__title--h1]:text-7xl"
          />
          <p className="mt-5 max-w-xl text-base leading-8 text-ivory/88 sm:text-lg">{active.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={active.primary.href} prefetch={false}>
              <Button size="lg">{active.primary.label}</Button>
            </Link>
            <Link href={active.secondary.href} prefetch={false}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/5 text-ivory backdrop-blur-sm hover:border-gold-soft hover:bg-white/10 hover:text-gold-soft"
              >
                {active.secondary.label}
              </Button>
            </Link>
          </div>

          <HeroSliderControls
            className="mt-8 sm:hidden"
            index={index}
            paused={paused}
            onTogglePause={() => setPaused((p) => !p)}
            onPrev={prev}
            onNext={next}
            onGoTo={goTo}
            showDots
          />
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-6 z-20 hidden items-center justify-end gap-4 sm:flex lg:bottom-8">
        <HeroSliderControls
          index={index}
          paused={paused}
          onTogglePause={() => setPaused((p) => !p)}
          onPrev={prev}
          onNext={next}
          onGoTo={goTo}
        />
      </Container>

      <p className="sr-only" aria-live="polite">
        اسلاید {index + 1} از {count}: {active.highlight}
      </p>
    </section>
  );
}