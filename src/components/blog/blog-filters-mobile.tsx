"use client";

import type { BlogFacets } from "@/services/blog.service";
import { BlogFiltersPanel, useActiveBlogFilterCount } from "@/components/blog/blog-filters";
import { FiltersSheet } from "@/components/ui/filters-sheet";

export function BlogFiltersMobile({
  facets,
  resultCount,
}: {
  facets: BlogFacets;
  resultCount: number;
}) {
  const activeCount = useActiveBlogFilterCount();

  return (
    <FiltersSheet
      triggerLabel="فیلتر و جستجو"
      sheetTitle="فیلتر مطالب"
      footerNoun="مطلب"
      activeCount={activeCount}
      resultCount={resultCount}
    >
      <BlogFiltersPanel facets={facets} variant="sheet" />
    </FiltersSheet>
  );
}
