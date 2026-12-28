import { STORIES } from "@/data/stories";
import type { Story } from "@/models/story";

export async function getStories(): Promise<Story[]> {
  return STORIES;
}

export async function getStoryById(id: string): Promise<Story | undefined> {
  return STORIES.find((s) => s.id === id);
}