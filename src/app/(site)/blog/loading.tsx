import { HeroPageSkeleton } from "@/components/ui/page-skeleton";
import { Container } from "@/components/ui/container";

function BlogCardSkeleton() {
  return (
    <div className="soft-card overflow-hidden">
      <div className="skeleton-shimmer aspect-[16/10] bg-[var(--surface-2)]" />
      <div className="space-y-3 p-6">
        <div className="skeleton-shimmer h-3 w-40 rounded-2xl bg-[var(--surface-2)]" />
        <div className="skeleton-shimmer h-8 w-full rounded-2xl bg-[var(--surface-2)]" />
        <div className="skeleton-shimmer h-3 w-full rounded-2xl bg-[var(--surface-2)]" />
      </div>
    </div>
  );
}

export default function BlogLoading() {
  return (
    <>
      <HeroPageSkeleton />
      <Container className="space-y-8 py-10">
        <div className="skeleton-shimmer soft-card h-44 w-full" />
        <div className="skeleton-shimmer soft-card aspect-[21/9] w-full" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <BlogCardSkeleton />
          <BlogCardSkeleton />
          <BlogCardSkeleton />
        </div>
      </Container>
    </>
  );
}