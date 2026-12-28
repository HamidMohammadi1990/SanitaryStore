"use client";

import { useState } from "react";
import { Bookmark, Check, Heart, Link2, Share2 } from "lucide-react";
import { useBlogBookmarksStore } from "@/store/blog-bookmarks.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/cn";

export function BlogArticleActions({
  postId,
  title,
}: {
  postId: string;
  title: string;
}) {
  const hydrated = useHydrated();
  const bookmarked = useBlogBookmarksStore((s) => s.ids.includes(postId));
  const toggleBookmark = useBlogBookmarksStore((s) => s.toggle);
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title, url, text: title });
        return;
      } catch {
        /* user cancelled */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  async function copyLink() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  const saved = hydrated && bookmarked;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => toggleBookmark(postId)}
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition",
          saved
            ? "border-gold bg-gold/12 text-gold-deep dark:text-gold-soft"
            : "border-[var(--line)] bg-[var(--surface)] hover:border-gold",
        )}
      >
        {saved ? <Bookmark className="size-4 fill-gold text-gold" /> : <Heart className="size-4" />}
        {saved ? "ذخیره شده" : "علاقه‌مندی"}
      </button>
      <button
        type="button"
        onClick={() => void share()}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-medium transition hover:border-gold"
      >
        <Share2 className="size-4" />
        اشتراک‌گذاری
      </button>
      <button
        type="button"
        onClick={() => void copyLink()}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-medium transition hover:border-gold"
      >
        {copied ? <Check className="size-4 text-gold-deep" /> : <Link2 className="size-4" />}
        {copied ? "کپی شد" : "کپی لینک"}
      </button>
    </div>
  );
}