"use client";

import { useState, type ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { formatNumber } from "@/lib/format";

export function FiltersSheet({
  triggerLabel,
  sheetTitle,
  footerNoun,
  activeCount,
  resultCount,
  children,
}: {
  triggerLabel: string;
  sheetTitle: string;
  footerNoun: string;
  activeCount: number;
  resultCount: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-5 lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="soft-card flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--line)] px-4 py-3.5 text-sm font-medium transition hover:border-gold/50"
      >
        <SlidersHorizontal className="size-4 text-gold-deep dark:text-gold-soft" />
        <span>{triggerLabel}</span>
        {activeCount > 0 ? (
          <span className="flex min-w-5 items-center justify-center rounded-full bg-gold px-1.5 py-0.5 text-[10px] font-bold text-ink">
            {formatNumber(activeCount)}
          </span>
        ) : null}
      </button>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title={sheetTitle}
        footer={
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-12 w-full rounded-2xl bg-gold text-sm font-semibold text-ink hover:bg-gold-soft"
          >
            مشاهده {formatNumber(resultCount)} {footerNoun}
          </button>
        }
      >
        {children}
      </BottomSheet>
    </div>
  );
}
