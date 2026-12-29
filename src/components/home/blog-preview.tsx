import Link from "next/link";
import type { BlogPost } from "@/models";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatDate } from "@/lib/format";
import { AppImage } from "@/components/media/app-image";

export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="pb-20 pt-4">
      <Container>
        <div className="mb-10 flex items-end justify-between">
          <SectionHeading
            eyebrow="مجله خورشید"
            title="راهنمای انتخاب و نگهداری"
            description="از فینیش شیرآلات تا سایز هود؛ محتوایی که قبل از خرید به کار می‌آید."
          />
          <Link
            href="/blog"
            className="hidden text-sm font-medium text-gold-deep underline-offset-4 hover:underline sm:block"
          >
            همه مطلب‌ها
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="soft-card soft-card-lift group overflow-hidden"
            >
              <AppImage
                src={post.cover}
                alt={post.title}
                className="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 33vw"
                imageClassName="group-hover:scale-105 duration-700"
              />
              <div className="p-5">
                <p className="text-xs text-gold-deep dark:text-gold-soft">
                  {post.category} · {formatDate(post.publishedAt)}
                </p>
                <h3 className="heading-display mt-2 text-lg leading-7">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}