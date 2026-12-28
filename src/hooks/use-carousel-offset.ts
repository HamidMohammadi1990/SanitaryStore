"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCarouselOffset(itemCount: number, pageSize = 1) {
  const [offset, setOffset] = useState(0);
  const [stepPx, setStepPx] = useState(280);
  const [visible, setVisible] = useState(1);
  const viewportRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);

  const stepItems = Math.max(1, pageSize);
  const maxOffset = Math.max(0, itemCount - visible);
  const pageCount = Math.max(1, Math.ceil((maxOffset + 1) / stepItems));
  const page = Math.min(pageCount - 1, Math.floor(offset / stepItems));

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const item = itemRef.current;
    if (!viewport || !item) return;
    const gap = 16;
    const itemWidth = item.offsetWidth;
    const step = itemWidth + gap;
    const count = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
    setStepPx(step);
    setVisible(count);
    setOffset((prev) => Math.min(prev, Math.max(0, itemCount - count)));
  }, [itemCount]);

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

  function shift(dir: "prev" | "next") {
    setOffset((prev) => {
      const delta = Math.min(stepItems, visible);
      if (dir === "next") return Math.min(maxOffset, prev + delta);
      return Math.max(0, prev - delta);
    });
  }

  return {
    viewportRef,
    itemRef,
    stepPx,
    offset,
    canPrev,
    canNext,
    shift,
    page,
    pageCount,
  };
}