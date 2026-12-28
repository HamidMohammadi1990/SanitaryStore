import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { BlogPost } from "@/models";
import { AppImage } from "@/components/media/app-image";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

export function BlogPostCard({
  post,
  featured,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="soft-card soft-card-lift group flex flex-col overflow-hidden sm:flex-row sm:items-stretch"
      >
        <div className="relative shrink-0 sm:w-[38%] sm:max-w-[17.5rem] lg:max-w-[19rem]">
          <span className="absolute top-3 right-3 z-10 rounded-full border border-white/20 bg-ink/55 px-2.5 py-1 text-[10px] font-medium tracking-wide text-ivory backdrop-blur-sm">
            منتخب مجله
          </span>
          <AppImage
            src={post.cover}
            alt={post.title}
            className="aspect-[2.4/1] max-h-[10.5rem] sm:aspect-auto sm:h-full sm:min-h-[11rem] sm:max-h-[12.75rem]"
            sizes="(max-width: 640px) 100vw, 320px"
            priority
            imageClassName="group-hover:scale-[1.04] duration-700"
          />
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col justify-center border-t border-[var(--line)] px-4 py-4 sm:border-t-0 sm:border-r sm:px-5 sm:py-4 lg:px-6">
          <p className="text-[11px] text-[var(--muted)]">
            <span className="text-gold-deep dark:text-gold-soft">{post.category}</span>
            <span className="mx-1.5 opacity-40">·</span>
            {formatDate(post.publishedAt)}
            <span className="mx-1.5 opacity-40">·</span>
            {post.readMinutes} دقیقه
          </p>
          <h2 className="heading-display mt-2 line-clamp-2 text-xl leading-8 sm:text-2xl sm:leading-9">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">{post.excerpt}</p>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-gold-deep transition group-hover:gap-2.5 dark:text-gold-soft">
            ادامهٔ مطلب
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn("soft-card soft-card-lift group flex h-full flex-col overflow-hidden")}
    >
      <AppImage
        src={post.cover}
        alt={post.title}
        className="aspect-[16/10]"
        sizes="(max-width: 768px) 100vw, 33vw"
        imageClassName="group-hover:scale-105 duration-700"
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs text-gold-deep dark:text-gold-soft">
          {post.category} · {formatDate(post.publishedAt)} · {post.readMinutes} دقیقه
        </p>
        <h2 className="heading-display mt-2 text-xl leading-8 sm:text-2xl">{post.title}</h2>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-7 text-[var(--muted)]">{post.excerpt}</p>
        <p className="mt-4 text-xs text-[var(--muted)]">{post.author}</p>
      </div>
    </Link>
  );
}