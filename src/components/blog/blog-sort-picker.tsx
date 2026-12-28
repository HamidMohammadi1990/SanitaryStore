"use client";

import { ArrowDownWideNarrow, Clock, Sparkles } from "lucide-react";
import type { BlogSort } from "@/services/blog.service";
import { SortRadioList } from "@/components/ui/sort-radio-list";

const OPTIONS: { value: BlogSort; label: string; hint: string; icon: typeof Sparkles }[] = [
  { value: "newest", label: "جدیدترین", hint: "تازه‌ترین انتشار", icon: Sparkles },
  { value: "oldest", label: "قدیمی‌ترین", hint: "آرشیو از قدیم", icon: Clock },
  { value: "short", label: "مطالعهٔ کوتاه", hint: "زیر چند دقیقه", icon: ArrowDownWideNarrow },
];

export function BlogSortPicker({
  value,
  onChange,
}: {
  value: BlogSort;
  onChange: (sort: BlogSort) => void;
}) {
  return (
    <SortRadioList
      label="مرتب‌سازی مطالب"
      value={value}
      onChange={onChange}
      options={OPTIONS}
    />
  );
}
