"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SearchModalBodySkeleton } from "@/components/ui/page-skeleton";
import { cn } from "@/lib/cn";

export function SearchModalSkeleton() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[130] flex items-start justify-center p-0 sm:items-center sm:p-6"
      role="presentation"
    >
      <div
        className="search-modal-backdrop absolute inset-0 bg-ink/70 backdrop-blur-sm"
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-busy="true"
        aria-label="در حال باز کردن جستجو"
        className="search-modal-panel relative z-10 flex max-h-[min(96dvh,40rem)] w-full max-w-2xl flex-col overflow-hidden rounded-t-[1.5rem] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-hover)] sm:rounded-[1.5rem]"
      >
        <div className="shrink-0 border-b border-[var(--line)] px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 sm:pt-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="space-y-2">
              <ModalBone className="h-3 w-16" />
              <ModalBone className="h-7 w-40" />
            </div>
            <ModalBone className="size-9 rounded-full" />
          </div>
          <ModalBone className="h-12 w-full rounded-2xl" />
        </div>
        <div className="min-h-0 flex-1 overflow-hidden px-4 py-4 sm:px-6">
          <SearchModalBodySkeleton />
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ModalBone({ className }: { className?: string }) {
  return (
    <div
      className={cn("skeleton-shimmer rounded-2xl bg-[var(--surface-2)]", className)}
      aria-hidden
    />
  );
}