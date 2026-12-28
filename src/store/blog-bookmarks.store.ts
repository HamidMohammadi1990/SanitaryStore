"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BlogBookmarksState {
  ids: string[];
  toggle: (postId: string) => void;
  has: (postId: string) => boolean;
}

export const useBlogBookmarksStore = create<BlogBookmarksState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (postId) => {
        const ids = get().ids;
        set({
          ids: ids.includes(postId) ? ids.filter((id) => id !== postId) : [...ids, postId],
        });
      },
      has: (postId) => get().ids.includes(postId),
    }),
    { name: "khorshid-blog-bookmarks" },
  ),
);