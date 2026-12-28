export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export const BREADCRUMB_HOME: BreadcrumbItem = { label: "خانه", href: "/" };

/** مسیر کامل از خانه؛ آخرین آیتم معمولاً بدون href (صفحهٔ فعلی). */
export function breadcrumbTrail(...tail: BreadcrumbItem[]): BreadcrumbItem[] {
  return [BREADCRUMB_HOME, ...tail];
}

export { SITE_URL as siteOrigin, absoluteUrl as breadcrumbAbsoluteUrl } from "@/lib/seo";