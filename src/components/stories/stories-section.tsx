import { getStories } from "@/services/story.service";
import { StoryStrip } from "@/components/stories/story-strip";

export async function StoriesSection() {
  const stories = await getStories();
  return <StoryStrip stories={stories} />;
}