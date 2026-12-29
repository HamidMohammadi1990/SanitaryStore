"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Story } from "@/models/story";
import { Container } from "@/components/ui/container";
import { useStoryEngagementStore } from "@/store/story-engagement.store";
import { cn } from "@/lib/cn";

const StoryViewer = dynamic(
  () => import("@/components/stories/story-viewer").then((mod) => ({ default: mod.StoryViewer })),
  { ssr: false },
);

export function StoryStrip({ stories }: { stories: Story[] }) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [stepPx, setStepPx] = useState(88);
  const [visibleCount, setVisibleCount] = useState(4);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const seenStoryIds = useStoryEngagementStore((s) => s.seenStoryIds);

  const maxOffset = Math.max(0, stories.length - visibleCount);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const first = track?.querySelector<HTMLElement>("li");
    if (!viewport || !first) return;

    const gap = 16;
    const itemWidth = first.offsetWidth;
    const step = itemWidth + gap;
    const count = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
    setStepPx(step);
    setVisibleCount(count);
    setOffset((prev) => Math.min(prev, Math.max(0, stories.length - count)));
  }, [stories.length]);

  useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [measure]);

  const shift = useCallback(
    (direction: "prev" | "next") => {
      setOffset((prev) => {
        if (direction === "next") return Math.min(maxOffset, prev + 1);
        return Math.max(0, prev - 1);
      });
    },
    [maxOffset],
  );

  if (stories.length === 0) return null;

  const canPrev = offset > 0;
  const canNext = offset < maxOffset;
  const translateX = offset * stepPx;

  const closeViewer = useCallback(() => setOpen(false), []);

  function openAt(index: number) {
    setStartIndex(index);
    setOpen(true);
  }

  function onItemKeyDown(e: KeyboardEvent<HTMLDivElement>, index: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openAt(index);
    }
  }

  return (
    <>
      <section
        className="border-b border-[var(--line)] bg-[var(--surface)] pt-4 pb-9 sm:pt-5 sm:pb-10"
        aria-label="استوری‌های خورشید"
      >
        <Container>
          <div className="mb-3">
            <p className="text-sm font-semibold">استوری‌های خورشید</p>
          </div>

          <div className="story-strip__carousel flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              disabled={!canPrev}
              onClick={() => shift("prev")}
              className="story-strip__nav"
              aria-label="استوری‌های قبلی"
            >
              <ChevronRight className="size-5" strokeWidth={2} aria-hidden />
            </button>

            <div ref={viewportRef} className="story-strip__viewport min-w-0 flex-1 overflow-hidden">
              <ul
                ref={trackRef}
                className="story-strip__track flex list-none gap-4 p-0 transition-transform duration-300 ease-out will-change-transform"
                style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
              >
                {stories.map((story, index) => {
                  const seen = seenStoryIds.includes(story.id);
                  return (
                    <li key={story.id} className="shrink-0 snap-none">
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => openAt(index)}
                        onKeyDown={(e) => onItemKeyDown(e, index)}
                        className="story-strip__btn group flex w-[4.5rem] cursor-pointer flex-col items-center gap-2 sm:w-20"
                        aria-label={seen ? `${story.title}، دیده‌شده` : `${story.title}، جدید`}
                      >
                        <span
                          className={cn("story-ring", seen ? "story-ring--seen" : "story-ring--new")}
                        >
                          <span className="story-ring__avatar">
                            <span className="story-ring__photo">
                              <Image
                                src={story.coverImage}
                                alt={story.title}
                                fill
                                draggable={false}
                                loading="lazy"
                                decoding="async"
                                quality={75}
                                sizes="80px"
                                className="pointer-events-none object-cover transition duration-300 group-hover:scale-105"
                              />
                            </span>
                          </span>
                          {seen ? null : <span className="story-ring__pip" aria-hidden />}
                        </span>
                        <span
                          className={cn(
                            "story-strip__title pointer-events-none w-full select-none text-center text-[0.65rem] leading-4 sm:text-xs",
                            seen ? "story-strip__title--seen" : "story-strip__title--new",
                          )}
                        >
                          {story.title}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <button
              type="button"
              disabled={!canNext}
              onClick={() => shift("next")}
              className="story-strip__nav"
              aria-label="استوری‌های بعدی"
            >
              <ChevronLeft className="size-5" strokeWidth={2} aria-hidden />
            </button>
          </div>
        </Container>
      </section>

      {open ? (
        <StoryViewer
          stories={stories}
          initialStoryIndex={startIndex}
          open
          onClose={closeViewer}
        />
      ) : null}
    </>
  );
}