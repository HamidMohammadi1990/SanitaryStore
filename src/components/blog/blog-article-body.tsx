import { AppImage } from "@/components/media/app-image";
import type { BlogPost } from "@/models";

export function BlogArticleBody({ post }: { post: BlogPost }) {
  const figures = post.figures ?? [];

  return (
    <div className="soft-card space-y-6 p-6 sm:p-8">
      {post.content.map((block, index) => {
        const isHeading = block.startsWith("## ");
        const related = figures.filter((figure) => figure.after === index);

        return (
          <div key={index} className="space-y-6">
            {isHeading ? (
              <h2 className="pt-2 font-display text-lg font-semibold text-ink first:pt-0 dark:text-ivory sm:text-xl">
                {block.slice(3)}
              </h2>
            ) : (
              <p className="text-sm leading-8 text-foreground sm:text-base">{block}</p>
            )}
            {related.map((figure) => (
              <figure
                key={`${figure.src}-${figure.after}`}
                className="overflow-hidden rounded-[1.1rem] border border-[var(--line)] bg-[var(--surface-2)]"
              >
                <AppImage
                  src={figure.src}
                  alt={figure.alt}
                  className="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 720px"
                  quality={90}
                />
                {figure.caption ? (
                  <figcaption className="px-4 py-3 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                    {figure.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        );
      })}
    </div>
  );
}
