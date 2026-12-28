"use client";

import { ArrowDownWideNarrow, ArrowUpWideNarrow, Sparkles, Star, TrendingUp } from "lucide-react";
import type { SortKey } from "@/models";
import { SORT_OPTIONS } from "@/lib/constants";
import { SortRadioList } from "@/components/ui/sort-radio-list";

const ICONS: Record<SortKey, typeof Sparkles> = {
  newest: Sparkles,
  popular: TrendingUp,
  "price-asc": ArrowDownWideNarrow,
  "price-desc": ArrowUpWideNarrow,
  rating: Star,
};

export function ProductSortPicker({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (sort: SortKey) => void;
}) {
  return (
    <SortRadioList
      label="مرتب‌سازی محصولات"
      value={value}
      onChange={onChange}
      options={SORT_OPTIONS.map((opt) => ({
        value: opt.value,
        label: opt.label,
        icon: ICONS[opt.value],
      }))}
    />
  );
}
