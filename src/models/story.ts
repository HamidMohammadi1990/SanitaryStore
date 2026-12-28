import type { ID } from "./common";

export interface StorySlide {
  id: ID;
  image: string;
  caption?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** مدت نمایش هر اسلاید (میلی‌ثانیه) */
  durationMs?: number;
}

export interface StoryComment {
  id: ID;
  authorName: string;
  text: string;
  createdAt: string;
}

export interface Story {
  id: ID;
  title: string;
  coverImage: string;
  authorName: string;
  authorAvatar?: string;
  publishedAt: string;
  slides: StorySlide[];
  baseLikeCount: number;
  seedComments: StoryComment[];
}