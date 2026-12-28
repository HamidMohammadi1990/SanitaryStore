import { blogPosts } from "@/data/blog";
import { getBlogComments } from "@/data/blog-comments";
import { getBlogAuthor } from "@/data/blog-authors";
import type { BlogComment, BlogPost } from "@/models";
import { blogCategoryLabel, blogCategorySlug } from "@/lib/blog-taxonomy";
import { catalogImage as I } from "@/lib/catalog-images";

export type BlogSort = "newest" | "oldest" | "short";

export const BLOG_PAGE_SIZE = 4;

export interface BlogQuery {
  category?: string;
  tag?: string;
  q?: string;
  sort?: BlogSort;
  page?: number;
  pageSize?: number;
}

export interface BlogFacets {
  categories: { slug: string; label: string; count: number }[];
  tags: { name: string; count: number }[];
}

async function getAll(): Promise<BlogPost[]> {
  "use cache";
  return [...blogPosts];
}

function sortPosts(posts: BlogPost[], sort: BlogSort): BlogPost[] {
  const list = [...posts];
  switch (sort) {
    case "oldest":
      return list.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
    case "short":
      return list.sort((a, b) => a.readMinutes - b.readMinutes || b.publishedAt.localeCompare(a.publishedAt));
    case "newest":
    default:
      return list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }
}

function matchesQuery(post: BlogPost, query: BlogQuery): boolean {
  if (query.category) {
    const label = blogCategoryLabel(query.category);
    if (!label || post.category !== label) return false;
  }
  if (query.tag && !post.tags.includes(query.tag)) return false;
  if (query.q) {
    const needle = query.q.trim().toLowerCase();
    if (!needle) return true;
    const hay = `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.category}`.toLowerCase();
    if (!hay.includes(needle)) return false;
  }
  return true;
}

export async function getBlogFacets(): Promise<BlogFacets> {
  const all = await getAll();
  const categoryCount = new Map<string, number>();
  const tagCount = new Map<string, number>();

  for (const post of all) {
    categoryCount.set(post.category, (categoryCount.get(post.category) ?? 0) + 1);
    for (const tag of post.tags) {
      tagCount.set(tag, (tagCount.get(tag) ?? 0) + 1);
    }
  }

  const categories = [...categoryCount.entries()]
    .map(([label, count]) => ({
      slug: blogCategorySlug(label),
      label,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  const tags = [...tagCount.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  return { categories, tags };
}

export async function queryBlogPosts(query: BlogQuery = {}): Promise<{
  items: BlogPost[];
  total: number;
  page: number;
  pageSize: number;
}> {
  const all = await getAll();
  const sort = query.sort ?? "newest";
  const filtered = all.filter((post) => matchesQuery(post, query));
  const sorted = sortPosts(filtered, sort);
  const total = sorted.length;
  const pageSize = Math.max(1, query.pageSize ?? (total || 1));
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, query.page ?? 1), pageCount);
  const start = (page - 1) * pageSize;
  return {
    items: sorted.slice(start, start + pageSize),
    total,
    page,
    pageSize,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const { items } = await queryBlogPosts({ sort: "newest" });
  return items;
}

export async function getLatestPosts(limit = 3): Promise<BlogPost[]> {
  const { items } = await queryBlogPosts({ sort: "newest" });
  return items.slice(0, limit);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const all = await getAll();
  return all.find((post) => post.slug === slug);
}

export function getPostGallery(post: BlogPost): string[] {
  if (post.gallery?.length) return post.gallery;
  const bySlug: Record<string, string[]> = {
    "concealed-flush-tank": [I.flushWallhung, I.flushPlate, I.toilet, I.flushInstall],
    "how-to-choose-basin-faucet": [I.faucet, I.faucetWall, I.basinCeramic, I.basin],
    "sepehr-basin-materials": [I.basinCeramic, I.basin, I.basinStone, I.basinVanity, I.faucet],
    "kitchen-hood-sizing": [I.hoodAngled, I.kitchen, I.cooktop, I.oven],
    "gold-vs-chrome-finish": [I.finishGold, I.faucet, I.finishBlack, I.shower],
    "built-in-oven-checklist": [I.oven, I.cooktop, I.kitchen, I.sink],
  };
  const list = bySlug[post.slug] ?? [post.cover, I.interior];
  return [...new Set(list)];
}

export async function getPostComments(slug: string): Promise<BlogComment[]> {
  return getBlogComments(slug);
}

export { getBlogAuthor };

export async function getRelatedPosts(post: BlogPost): Promise<BlogPost[]> {
  const all = await getAll();
  return all
    .filter(
      (item) =>
        item.id !== post.id &&
        (item.category === post.category || item.tags.some((tag) => post.tags.includes(tag))),
    )
    .slice(0, 3);
}