import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import {
  getPostBySlug,
  getRelatedPosts,
  getPostGallery,
  getPostComments,
  getBlogAuthor,
} from "@/services/blog.service";
import { blogCategorySlug } from "@/lib/blog-taxonomy";
import { formatDate, formatNumber, formatPrice } from "@/lib/format";
import { AppImage } from "@/components/media/app-image";
import { ArticleSkeleton } from "@/components/ui/page-skeleton";
import { Rating } from "@/components/ui/rating";
import { BlogArticleGallery } from "@/components/blog/blog-article-gallery";
import { BlogArticleBody } from "@/components/blog/blog-article-body";
import { BlogArticleActions } from "@/components/blog/blog-article-actions";
import { BlogAuthorCard } from "@/components/blog/blog-author-card";
import { BlogComments } from "@/components/blog/blog-comments";
import { BlogRelatedDeferred } from "@/components/blog/blog-related-deferred";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "مقاله", robots: { index: false, follow: false } };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    imageAlt: post.title,
    type: "article",
    keywords: post.tags,
    publishedTime: post.publishedAt,
    modifiedTime: post.publishedAt,
    authors: [post.author],
  });
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <BlogPostDetails params={params} />
    </Suspense>
  );
}

async function BlogPostDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [related, comments, author] = await Promise.all([
    getRelatedPosts(post),
    getPostComments(slug),
    Promise.resolve(getBlogAuthor(post.author)),
  ]);

  const gallery = getPostGallery(post);
  const rating = post.rating ?? 4.7;
  const reviewCount = post.reviewCount ?? comments.length;
  const categorySlug = blogCategorySlug(post.category);

  return (
    <article>
      <JsonLd data={articleJsonLd(post)} />
      <div className="relative h-[38vh] min-h-[14rem] max-h-[22rem] sm:min-h-[16rem]">
        <AppImage
          src={post.cover}
          alt={post.title}
          className="absolute inset-0"
          sizes="100vw"
          priority
          quality={90}
        />
        <div className="hero-scrim absolute inset-0" />
        <Container className="relative flex h-full flex-col justify-end pb-8 text-ivory sm:pb-10">
          <Breadcrumbs
            variant="on-dark"
            className="mb-4"
            items={breadcrumbTrail(
              { href: "/blog", label: "مجله" },
              { href: `/blog?category=${categorySlug}`, label: post.category },
              { label: post.title },
            )}
          />
          <h1 className="heading-display max-w-3xl font-display text-3xl leading-snug sm:text-4xl">
            {post.title}
          </h1>
        </Container>
      </div>

      <Container className="py-8 sm:py-10">
        <div className="flex flex-col gap-6 border-b border-[var(--line)] pb-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
              <span>{formatDate(post.publishedAt)}</span>
              <span className="opacity-40">·</span>
              <span>{formatNumber(post.readMinutes)} دقیقه مطالعه</span>
              <span className="opacity-40">·</span>
              <Rating value={rating} count={reviewCount} />
            </div>
            <p className="text-base leading-8 text-[var(--muted)] sm:text-lg">{post.excerpt}</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs transition hover:border-gold"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
          <BlogArticleActions postId={post.id} title={post.title} />
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-12">
          <div className="min-w-0 space-y-10">
            <BlogArticleGallery images={gallery} alt={post.title} />

            <BlogArticleBody post={post} />

            <BlogAuthorCard author={author} />

            <BlogComments initialComments={comments} />
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="soft-card p-4">
              <BlogAuthorCard author={author} compact />
            </div>
            <div className="soft-card overflow-hidden p-0 text-sm">
              <p className="border-b border-[var(--line)] px-4 py-3 text-xs font-medium text-[var(--muted)]">
                اطلاعات مطلب
              </p>
              <dl className="divide-y divide-[var(--line)]">
                {(
                  [
                    ["دسته", post.category],
                    ["انتشار", formatDate(post.publishedAt)],
                    ["مطالعه", `${formatNumber(post.readMinutes)} دقیقه`],
                    ["امتیاز", `${rating.toFixed(1)} از ۵`],
                    ["نظرات", formatNumber(reviewCount)],
                    author.articlesCount ? ["مطالب نویسنده", formatNumber(author.articlesCount)] : null,
                    author.experienceYears ? ["سابقه", `${formatNumber(author.experienceYears)} سال`] : null,
                    ["بودجه", `${formatPrice(post.budgetMin)} تا ${formatPrice(post.budgetMax)}`],
                  ] as ([string, string] | null)[]
                )
                  .filter((row): row is [string, string] => Boolean(row))
                  .map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[6.5rem_1fr] items-start gap-3 px-4 py-2.5">
                      <dt className="text-xs text-[var(--muted)]">{label}</dt>
                      <dd className="text-xs font-medium leading-6">{value}</dd>
                    </div>
                  ))}
              </dl>
            </div>
            <Link
              href={`/blog?category=${categorySlug}`}
              className="block rounded-xl border border-[var(--line)] px-4 py-3 text-center text-sm transition hover:border-gold"
            >
              مطالب بیشتر در «{post.category}»
            </Link>
          </aside>
        </div>

        <BlogRelatedDeferred posts={related} />
      </Container>
    </article>
  );
}