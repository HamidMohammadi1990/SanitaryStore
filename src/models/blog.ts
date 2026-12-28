import type { ID } from "./common";

export interface BlogPost {
  id: ID;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  cover: string;
  category: string;
  author: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  /** بازه بودجهٔ تومانی که مطلب معمولاً دربارهٔ آن است (برای فیلتر مجله) */
  budgetMin: number;
  budgetMax: number;
  gallery?: string[];
  figures?: { after: number; src: string; alt: string; caption?: string }[];
  rating?: number;
  reviewCount?: number;
}

export interface BlogComment {
  id: string;
  author: string;
  body: string;
  createdAt: string;
  helpful?: number;
}
