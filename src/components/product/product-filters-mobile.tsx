"use client";

import type { Brand } from "@/models";
import type { ProductFacets } from "@/services/product.service";
import { ProductFiltersPanel, useActiveProductFilterCount } from "@/components/product/product-filters";
import type { ProductCategoryTreeNode } from "@/components/product/product-category-tree";
import { FiltersSheet } from "@/components/ui/filters-sheet";

export function ProductFiltersMobile({
  tree,
  brands,
  facets,
  resultCount,
  basePath = "/products",
  showCategoryTree = true,
}: {
  tree: ProductCategoryTreeNode[];
  brands: Brand[];
  facets: ProductFacets;
  resultCount: number;
  basePath?: string;
  showCategoryTree?: boolean;
}) {
  const activeCount = useActiveProductFilterCount();

  return (
    <FiltersSheet
      triggerLabel="فیلتر و مرتب‌سازی"
      sheetTitle="فیلتر محصولات"
      footerNoun="محصول"
      activeCount={activeCount}
      resultCount={resultCount}
    >
      <ProductFiltersPanel
        tree={tree}
        brands={brands}
        facets={facets}
        variant="sheet"
        basePath={basePath}
        showCategoryTree={showCategoryTree}
      />
    </FiltersSheet>
  );
}
