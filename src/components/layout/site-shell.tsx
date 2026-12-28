import type { ReactNode } from "react";
import { Footer } from "./footer";
import { SiteFrame } from "./site-frame";
import { getCategoryTree, getRootCategories } from "@/services/category.service";
import { getFeaturedBrands } from "@/services/brand.service";

export async function SiteShell({ children }: { children: ReactNode }) {
  const [tree, categories, brands] = await Promise.all([
    getCategoryTree(),
    getRootCategories(),
    getFeaturedBrands(),
  ]);

  return (
    <SiteFrame tree={tree} footer={<Footer categories={categories} brands={brands} />}>
      {children}
    </SiteFrame>
  );
}
