"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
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
  const dragStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);
  const [dragDx, setDragDx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const seenStoryIds = useStoryEngagementStore((s) => s.seenStoryIds);

  const SWIPE_THRESHOLD_PX = 48;
  const DRAG_CLICK_GUARD_PX = 10;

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

  const onViewportPointerDown = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    dragStartXRef.current = e.clientX;
    didSwipeRef.current = false;
    setDragDx(0);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onViewportPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > DRAG_CLICK_GUARD_PX) didSwipeRef.current = true;
    setDragDx(dx);
  }, []);

  const finishViewportDrag = useCallback(
    (clientX: number) => {
      if (dragStartXRef.current === null) return;
      const dx = clientX - dragStartXRef.current;
      dragStartXRef.current = null;
      setDragDx(0);
      setIsDragging(false);

      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (dx > 0) shift("prev");
      else shift("next");
    },
    [shift],
  );

  const onViewportPointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (dragStartXRef.current === null) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      finishViewportDrag(e.clientX);
    },
    [finishViewportDrag],
  );

  const onViewportPointerCancel = useCallback(() => {
    if (dragStartXRef.current === null) return;
    dragStartXRef.current = null;
    setDragDx(0);
    setIsDragging(false);
  }, []);

  const closeViewer = useCallback(() => setOpen(false), []);

  if (stories.length === 0) return null;

  const canPrev = offset > 0;
  const canNext = offset < maxOffset;
  const translateX = offset * stepPx - dragDx;

  function openAt(index: number) {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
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
        className="border-b border-[var(--line)] bg-[var(--surface)] pt-3 pb-4 sm:pt-4 sm:pb-5"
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
              className="story-strip__nav hidden sm:grid"
              aria-label="استوری‌های قبلی"
            >
              <ChevronRight className="size-5" strokeWidth={2} aria-hidden />
            </button>

            <div
              ref={viewportRef}
              className="story-strip__viewport min-w-0 flex-1 overflow-hidden"
              onPointerDown={onViewportPointerDown}
              onPointerMove={onViewportPointerMove}
              onPointerUp={onViewportPointerUp}
              onPointerCancel={onViewportPointerCancel}
            >
              <ul
                ref={trackRef}
                className={cn(
                  "story-strip__track flex list-none gap-4 p-0 will-change-transform",
                  isDragging ? "transition-none" : "transition-transform duration-300 ease-out",
                )}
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
                                loading={index < 8 ? "eager" : "lazy"}
                                fetchPriority={index < 4 ? "high" : "auto"}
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
                            "story-strip__title pointer-events-none w-full select-none text-center text-[0.625rem] leading-[0.95rem] sm:text-[0.6875rem] sm:leading-4",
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
              className="story-strip__nav hidden sm:grid"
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