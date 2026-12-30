"use client";

import { ThumbsUp } from "lucide-react";
import type { BlogComment } from "@/models";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

function initials(name: string) {
  const parts = name.replace(/[.\u200c]/g, " ").trim().split(/\s+/);
  return (parts[0]?.[0] ?? "ک") + (parts[1]?.[0] ?? "");
}

export function BlogCommentCard({
  comment,
  className,
  layout = "carousel",
}: {
  comment: BlogComment;
  className?: string;
  layout?: "carousel" | "list";
}) {
  return (
    <article
      className={cn(
        "product-review",
        layout === "carousel" && "shrink-0 sm:w-[21rem]",
        layout === "list" && "w-full",
        comment.author === "تیم خورشید" && "border-gold/35 bg-gold/10",
        className,
      )}
    >
      <header className="product-review__head">
        <span className="product-review__avatar" aria-hidden>
          {initials(comment.author)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{comment.author}</p>
          <time className="mt-0.5 block text-xs text-[var(--muted)]" dateTime={comment.createdAt}>
            {formatDate(comment.createdAt)}
          </time>
        </div>
      </header>
      <p className="mt-4 flex-1 text-sm leading-7 text-[var(--muted)]">{comment.body}</p>
      {comment.helpful ? (
        <p className="mt-4 inline-flex items-center gap-1 text-[11px] text-[var(--muted)]">
          <ThumbsUp className="size-3.5 shrink-0" aria-hidden />
          {comment.helpful} نفر مفید دانستند
        </p>
      ) : null}
    </article>
  );
}