/** اسلاگ پایدار برای فیلتر دسته در URL */
export const BLOG_CATEGORY_SLUGS: Record<string, string> = {
  "راهنمای خرید": "buying-guide",
  "طراحی سرویس": "bathroom-design",
  آشپزخانه: "kitchen",
  "باززایی سرویس": "renovation",
};

export const BLOG_CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  Object.entries(BLOG_CATEGORY_SLUGS).map(([label, slug]) => [slug, label]),
);

export function blogCategorySlug(label: string): string {
  return BLOG_CATEGORY_SLUGS[label] ?? label;
}

export function blogCategoryLabel(slug: string): string | undefined {
  return BLOG_CATEGORY_LABELS[slug];
}

/** گره درخت دسته‌بندی مجله — فقط برگ‌ها `slug` فیلتر دارند */
export interface BlogCategoryTreeNode {
  id: string;
  label: string;
  /** خالی = همه مطالب؛ برای گروه والد تعریف نشود */
  slug?: string;
  children?: BlogCategoryTreeNode[];
}

export const BLOG_CATEGORY_TREE: BlogCategoryTreeNode[] = [
  { id: "all", label: "همه مطالب", slug: "" },
  {
    id: "bath-group",
    label: "سرویس و حمام",
    children: [
      { id: "bathroom-design", label: "طراحی سرویس", slug: "bathroom-design" },
      { id: "renovation", label: "بازسازی سرویس", slug: "renovation" },
    ],
  },
  { id: "kitchen", label: "آشپزخانه", slug: "kitchen" },
  { id: "buying-guide", label: "راهنمای خرید", slug: "buying-guide" },
];

export function blogCategorySlugInTree(slug: string, nodes = BLOG_CATEGORY_TREE): boolean {
  for (const node of nodes) {
    if (node.slug === slug) return true;
    if (node.children && blogCategorySlugInTree(slug, node.children)) return true;
  }
  return false;
}