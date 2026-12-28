"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { StoryComment } from "@/models/story";

export type UserStoryComment = StoryComment & { isLocal?: boolean };

interface StoryEngagementState {
  likedStoryIds: string[];
  seenStoryIds: string[];
  userComments: Record<string, UserStoryComment[]>;
  toggleLike: (storyId: string) => void;
  isLiked: (storyId: string) => boolean;
  markSeen: (storyId: string) => void;
  addComment: (storyId: string, text: string, authorName?: string) => void;
  getComments: (storyId: string, seed: StoryComment[]) => UserStoryComment[];
  likeCount: (storyId: string, base: number) => number;
}

function newCommentId() {
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useStoryEngagementStore = create<StoryEngagementState>()(
  persist(
    (set, get) => ({
      likedStoryIds: [],
      seenStoryIds: [],
      userComments: {},

      toggleLike: (storyId) => {
        const liked = get().likedStoryIds;
        set({
          likedStoryIds: liked.includes(storyId)
            ? liked.filter((id) => id !== storyId)
            : [...liked, storyId],
        });
      },

      isLiked: (storyId) => get().likedStoryIds.includes(storyId),

      markSeen: (storyId) => {
        const seen = get().seenStoryIds;
        if (seen.includes(storyId)) return;
        set({ seenStoryIds: [...seen, storyId] });
      },

      addComment: (storyId, text, authorName = "مهمان") => {
        const trimmed = text.trim();
        if (!trimmed) return;
        const entry: UserStoryComment = {
          id: newCommentId(),
          authorName,
          text: trimmed,
          createdAt: new Date().toISOString(),
          isLocal: true,
        };
        const prev = get().userComments[storyId] ?? [];
        set({
          userComments: {
            ...get().userComments,
            [storyId]: [...prev, entry],
          },
        });
      },

      getComments: (storyId, seed) => {
        const local = get().userComments[storyId] ?? [];
        return [...seed, ...local];
      },

      likeCount: (storyId, base) => {
        return base + (get().isLiked(storyId) ? 1 : 0);
      },
    }),
    { name: "khorshid-story-engagement" },
  ),
);