"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { ChevronLeft, Heart, MessageCircle, Send, X } from "lucide-react";
import type { Story } from "@/models/story";
import { useStoryEngagementStore } from "@/store/story-engagement.store";
import { useAuthStore } from "@/store/auth.store";
import { AuthModal } from "@/components/auth/auth-modal";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const DEFAULT_SLIDE_MS = 12_000;
const COMMENTS_PAGE_SIZE = 8;

function formatCommentTime(iso: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function StoryViewer({
  stories,
  initialStoryIndex,
  open,
  onClose,
}: {
  stories: Story[];
  initialStoryIndex: number;
  open: boolean;
  onClose: () => void;
}) {
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [commentDraft, setCommentDraft] = useState("");
  const [commentPage, setCommentPage] = useState(1);
  const [mounted, setMounted] = useState(false);
  const paused = commentsOpen || authOpen;
  const startedAt = useRef(0);
  const elapsedBeforePause = useRef(0);
  const goNextRef = useRef<() => void>(() => {});

  const toggleLike = useStoryEngagementStore((s) => s.toggleLike);
  const likedStoryIds = useStoryEngagementStore((s) => s.likedStoryIds);
  const userCommentsMap = useStoryEngagementStore((s) => s.userComments);
  const markSeen = useStoryEngagementStore((s) => s.markSeen);
  const addComment = useStoryEngagementStore((s) => s.addComment);
  const user = useAuthStore((s) => s.user);

  const story = stories[storyIndex];
  const slide = story?.slides[slideIndex];

  const goNextSlide = useCallback(() => {
    if (!story) return;
    if (slideIndex < story.slides.length - 1) {
      setSlideIndex((i) => i + 1);
      return;
    }
    if (storyIndex < stories.length - 1) {
      setStoryIndex((i) => i + 1);
      setSlideIndex(0);
      return;
    }
    onClose();
  }, [onClose, slideIndex, stories.length, story, storyIndex]);

  goNextRef.current = goNextSlide;

  const goPrevSlide = useCallback(() => {
    if (!story) return;
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1);
      return;
    }
    if (storyIndex > 0) {
      const prev = stories[storyIndex - 1];
      setStoryIndex((i) => i - 1);
      setSlideIndex(Math.max(0, prev.slides.length - 1));
    }
  }, [slideIndex, stories, story, storyIndex]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) {
      setStoryIndex(initialStoryIndex);
      setSlideIndex(0);
      setCommentsOpen(false);
      setCommentDraft("");
      setCommentPage(1);
    }
  }, [open, initialStoryIndex]);

  useEffect(() => {
    setCommentPage(1);
  }, [story?.id]);

  useEffect(() => {
    if (commentsOpen) setCommentPage(1);
  }, [commentsOpen]);

  useEffect(() => {
    if (!open || !story) return;
    markSeen(story.id);
  }, [open, story, markSeen]);

  useEffect(() => {
    if (!open || !slide) return;
    startedAt.current = performance.now();
    elapsedBeforePause.current = 0;
    setProgress(0);
  }, [open, storyIndex, slideIndex, slide]);

  useEffect(() => {
    if (!open || !slide) return;

    const duration = slide.durationMs ?? DEFAULT_SLIDE_MS;

    if (paused) {
      elapsedBeforePause.current += performance.now() - startedAt.current;
      return;
    }

    startedAt.current = performance.now();
    let frame = 0;
    let stopped = false;

    const tick = (now: number) => {
      if (stopped) return;
      const elapsed = elapsedBeforePause.current + (now - startedAt.current);
      const ratio = Math.min(1, elapsed / duration);
      setProgress(ratio);
      if (ratio >= 1) {
        stopped = true;
        elapsedBeforePause.current = 0;
        goNextRef.current();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, [open, paused, slide, storyIndex, slideIndex]);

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
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (commentsOpen) setCommentsOpen(false);
        else onClose();
      }
      if (e.key === "ArrowLeft") goNextSlide();
      if (e.key === "ArrowRight") goPrevSlide();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commentsOpen, goNextSlide, goPrevSlide, onClose, open]);

  function submitComment(e: FormEvent) {
    e.preventDefault();
    if (!story) return;
    if (!user) {
      setAuthOpen(true);
      return;
    }
    addComment(story.id, commentDraft, user.name);
    setCommentDraft("");
    const nextTotal =
      story.seedComments.length + (userCommentsMap[story.id]?.length ?? 0) + 1;
    setCommentPage(Math.max(1, Math.ceil(nextTotal / COMMENTS_PAGE_SIZE)));
  }

  if (!mounted || !open || !story || !slide) return null;

  const liked = likedStoryIds.includes(story.id);
  const likes = story.baseLikeCount + (liked ? 1 : 0);
  const comments = [...story.seedComments, ...(userCommentsMap[story.id] ?? [])];
  const commentPageCount = Math.max(1, Math.ceil(comments.length / COMMENTS_PAGE_SIZE));
  const safeCommentPage = Math.min(commentPage, commentPageCount);
  const pagedComments = comments.slice(
    (safeCommentPage - 1) * COMMENTS_PAGE_SIZE,
    safeCommentPage * COMMENTS_PAGE_SIZE,
  );

  return createPortal(
    <div
      className="story-viewer fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-0 sm:p-4"
      role="dialog"
      aria-modal
      aria-label={`استوری ${story.title}`}
    >
      <button
        type="button"
        className="absolute inset-0 z-0 cursor-default"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        className="story-viewer__frame relative z-10 flex h-dvh w-full max-w-md flex-col overflow-hidden bg-ink sm:h-[min(92dvh,52rem)] sm:rounded-2xl sm:border sm:border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="story-viewer__progress" aria-hidden>
          {story.slides.map((s, i) => {
            const fill = i < slideIndex ? 1 : i === slideIndex ? progress : 0;
            return (
              <div key={s.id} className="story-viewer__bar">
                <span className="story-viewer__bar-fill" style={{ transform: `scaleX(${fill})` }} />
              </div>
            );
          })}
        </div>

        <div className="relative min-h-0 flex-1">
          <Image
            key={`${story.id}-${slide.id}`}
            src={slide.image}
            alt={slide.caption ?? story.title}
            fill
            loading="eager"
            decoding="async"
            quality={75}
            sizes="(max-width: 480px) 100vw, 420px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/70" />

          <div className="absolute inset-x-0 top-12 z-30 flex items-center gap-3 px-4">
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-white/30">
              <Image
                src={story.authorAvatar ?? story.coverImage}
                alt={story.authorName}
                fill
                loading="lazy"
                decoding="async"
                quality={75}
                sizes="36px"
                className="object-cover"
              />
            </span>
            <div className="min-w-0 flex-1 text-white">
              <p className="truncate text-sm font-semibold">{story.authorName}</p>
              <p className="truncate text-xs text-white/70">{story.title}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="ms-auto grid size-9 shrink-0 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm"
              aria-label="بستن استوری"
            >
              <X className="size-5" />
            </button>
          </div>

          <button
            type="button"
            className="absolute inset-y-0 right-0 z-10 w-1/3"
            aria-label="اسلاید قبل"
            onClick={(e) => {
              e.stopPropagation();
              goPrevSlide();
            }}
          />
          <button
            type="button"
            className="absolute inset-y-0 left-0 z-10 w-1/3"
            aria-label="اسلاید بعد"
            onClick={(e) => {
              e.stopPropagation();
              goNextSlide();
            }}
          />

          <div className="absolute inset-x-0 bottom-0 z-20 space-y-4 p-4 pb-6">
            {slide.caption ? (
              <p className="text-sm leading-7 text-white/95 drop-shadow-sm">{slide.caption}</p>
            ) : null}
            {slide.ctaHref && slide.ctaLabel ? (
              <Link
                href={slide.ctaHref}
                className="inline-flex rounded-full bg-gold px-4 py-2 text-xs font-semibold text-ink"
                onClick={onClose}
              >
                {slide.ctaLabel}
              </Link>
            ) : null}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleLike(story.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-2 text-sm text-white backdrop-blur-sm",
                  liked && "text-rose-300",
                )}
              >
                <Heart className={cn("size-5", liked && "fill-current")} aria-hidden />
                <span>{formatNumber(likes)}</span>
                <span className="sr-only">پسندیدن</span>
              </button>
              <button
                type="button"
                onClick={() => setCommentsOpen(true)}
                className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-2 text-sm text-white backdrop-blur-sm"
              >
                <MessageCircle className="size-5" aria-hidden />
                <span>{formatNumber(comments.length)}</span>
                <span className="sr-only">نظرات</span>
              </button>
              {storyIndex < stories.length - 1 ? (
                <button
                  type="button"
                  className="mr-auto flex items-center gap-1 rounded-full bg-black/40 px-2 py-2 text-white backdrop-blur-sm"
                  onClick={() => {
                    setStoryIndex((i) => i + 1);
                    setSlideIndex(0);
                  }}
                  aria-label="استوری بعدی"
                >
                  <ChevronLeft className="size-5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {commentsOpen ? (
          <div className="absolute inset-0 z-40 flex flex-col justify-end bg-black/50 backdrop-blur-[2px]">
            <button
              type="button"
              className="min-h-0 flex-1"
              aria-label="بستن نظرات"
              onClick={() => setCommentsOpen(false)}
            />
            <div className="flex max-h-[70%] flex-col rounded-t-2xl border border-white/10 bg-[var(--surface)] text-foreground shadow-2xl">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
                <p className="text-sm font-semibold">نظرات ({formatNumber(comments.length)})</p>
                <button
                  type="button"
                  onClick={() => setCommentsOpen(false)}
                  className="grid size-9 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-gold hover:text-foreground"
                  aria-label="بستن نظرات"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              <ul className="min-h-[6rem] flex-1 list-none space-y-3 overflow-y-auto p-4">
                {comments.length === 0 ? (
                  <li className="text-center text-sm text-[var(--muted)]">اولین نفر نظر بدهید.</li>
                ) : (
                  pagedComments.map((c) => (
                    <li key={c.id} className="text-sm">
                      <p className="font-semibold">{c.authorName}</p>
                      <p className="mt-0.5 leading-6 text-[var(--muted)]">{c.text}</p>
                      <p className="mt-1 text-[0.65rem] text-[var(--muted)]">{formatCommentTime(c.createdAt)}</p>
                    </li>
                  ))
                )}
              </ul>
              {commentPageCount > 1 ? (
                <nav
                  className="flex items-center justify-between gap-3 border-t border-[var(--line)] px-4 py-2.5"
                  aria-label="صفحه‌بندی نظرات"
                >
                  <button
                    type="button"
                    disabled={safeCommentPage <= 1}
                    onClick={() => setCommentPage((p) => Math.max(1, p - 1))}
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition enabled:hover:bg-[var(--surface-2)] enabled:hover:text-foreground disabled:opacity-40"
                  >
                    قبلی
                  </button>
                  <p className="text-xs text-[var(--muted)]">
                    صفحه {formatNumber(safeCommentPage)} از {formatNumber(commentPageCount)}
                    <span className="mx-1 text-[var(--line)]">·</span>
                    {formatNumber(comments.length)} نظر
                  </p>
                  <button
                    type="button"
                    disabled={safeCommentPage >= commentPageCount}
                    onClick={() => setCommentPage((p) => Math.min(commentPageCount, p + 1))}
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition enabled:hover:bg-[var(--surface-2)] enabled:hover:text-foreground disabled:opacity-40"
                  >
                    بعدی
                  </button>
                </nav>
              ) : null}
              {user ? (
                <form onSubmit={submitComment} className="flex gap-2 border-t border-[var(--line)] p-3">
                  <input
                    value={commentDraft}
                    onChange={(e) => setCommentDraft(e.target.value)}
                    placeholder="نظر خود را بنویسید…"
                    className="h-11 min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3 text-sm outline-none focus:border-gold/50"
                    maxLength={280}
                  />
                  <button
                    type="submit"
                    disabled={!commentDraft.trim()}
                    className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold text-ink disabled:opacity-40"
                    aria-label="ارسال نظر"
                  >
                    <Send className="size-4" />
                  </button>
                </form>
              ) : (
                <div className="border-t border-[var(--line)] p-3">
                  <p className="mb-2 text-center text-xs text-[var(--muted)]">برای ثبت نظر وارد شوید.</p>
                  <button
                    type="button"
                    onClick={() => setAuthOpen(true)}
                    className="h-11 w-full rounded-xl bg-gold text-sm font-medium text-ink"
                  >
                    ورود برای نظر دادن
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        reason="برای ثبت نظر روی استوری، وارد حساب خورشید شوید."
      />
    </div>,
    document.body,
  );
}