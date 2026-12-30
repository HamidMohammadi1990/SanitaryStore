"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useDialogOpen } from "@/hooks/use-dialog-open";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function BottomSheet({ open, onClose, title, children, footer, className }: BottomSheetProps) {
  useDialogOpen(open, onClose);

  useEffect(() => {
    if (!open) return;
    const prevHtml = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="bottom-sheet-root fixed inset-0 z-[60] lg:hidden is-open" role="presentation">
      <button
        type="button"
        aria-label="بستن پنجره فیلتر"
        className="bottom-sheet-backdrop absolute inset-0 bg-ink/55"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bottom-sheet-title"
        className={cn(
          "bottom-sheet-panel absolute inset-x-0 bottom-0 flex max-h-[min(92dvh,42rem)] flex-col rounded-t-[1.35rem] border border-[var(--line)] bg-[var(--surface)] shadow-[0_-12px_48px_-12px_rgba(22,19,16,0.28)]",
          className,
        )}
      >
        <div className="flex shrink-0 justify-center pt-2.5" aria-hidden>
          <span className="h-1 w-11 rounded-full bg-[var(--line)]" />
        </div>
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
          <h2 id="bottom-sheet-title" className="text-base font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex size-9 touch-manipulation items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-gold hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">{children}</div>
        {footer ? (
          <footer className="shrink-0 border-t border-[var(--line)] bg-[var(--surface)] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}