"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";

const SWIPE_THRESHOLD_PX = 48;
const DRAG_CLICK_GUARD_PX = 10;

type CarouselOffsetOptions = {
  /** زیر این عرض، هر اسلاید به‌اندازهٔ viewport کاروسل (بدون brتون با دکمه‌های کناری) */
  fullWidthBelowPx?: number;
};

export function useCarouselOffset(itemCount: number, pageSize = 1, options: CarouselOffsetOptions = {}) {
  const { fullWidthBelowPx = 0 } = options;
  const [offset, setOffset] = useState(0);
  const [stepPx, setStepPx] = useState(280);
  const [visible, setVisible] = useState(1);
  const [slideWidth, setSlideWidth] = useState<number | undefined>(undefined);
  const viewportRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const dragStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);
  const [dragDx, setDragDx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stepItems = Math.max(1, pageSize);
  const maxOffset = Math.max(0, itemCount - visible);
  const pageCount = Math.max(1, Math.ceil((maxOffset + 1) / stepItems));
  const page = Math.min(pageCount - 1, Math.floor(offset / stepItems));

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const item = itemRef.current;
    if (!viewport || !item) return;
    const gap = 16;
    const useFullWidth = fullWidthBelowPx > 0 && viewport.clientWidth < fullWidthBelowPx;
    const itemWidth = useFullWidth ? viewport.clientWidth : item.offsetWidth;
    const step = itemWidth + gap;
    const count = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
    setSlideWidth(useFullWidth ? itemWidth : undefined);
    setStepPx(step);
    setVisible(count);
    setOffset((prev) => Math.min(prev, Math.max(0, itemCount - count)));
  }, [itemCount, fullWidthBelowPx]);

  useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [measure]);

  const canPrev = offset > 0;
  const canNext = offset < maxOffset;

  const shift = useCallback(
    (dir: "prev" | "next") => {
      setOffset((prev) => {
        const delta = Math.min(stepItems, visible);
        if (dir === "next") return Math.min(maxOffset, prev + delta);
        return Math.max(0, prev - delta);
      });
    },
    [maxOffset, stepItems, visible],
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

  const onClickCaptureGuard = useCallback((e: MouseEvent) => {
    if (!didSwipeRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    didSwipeRef.current = false;
  }, []);

  const trackTransform = `translate3d(${offset * stepPx - dragDx}px, 0, 0)`;

  return {
    viewportRef,
    itemRef,
    stepPx,
    slideWidth,
    offset,
    dragDx,
    isDragging,
    trackTransform,
    canPrev,
    canNext,
    shift,
    page,
    pageCount,
    onClickCaptureGuard,
    viewportHandlers: {
      onPointerDown: onViewportPointerDown,
      onPointerMove: onViewportPointerMove,
      onPointerUp: onViewportPointerUp,
      onPointerCancel: onViewportPointerCancel,
    },
  };
}