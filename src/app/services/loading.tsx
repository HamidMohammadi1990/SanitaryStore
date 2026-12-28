import { HeroPageSkeleton } from "@/components/ui/page-skeleton";
import { Container } from "@/components/ui/container";

export default function ServicesLoading() {
  return (
    <>
      <HeroPageSkeleton tall />
      <Container className="grid gap-6 py-12 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="soft-card overflow-hidden">
            <div className="skeleton-shimmer h-44 bg-[var(--surface-2)]" />
            <div className="space-y-3 p-5">
              <div className="skeleton-shimmer h-7 w-[66%] rounded-2xl bg-[var(--surface-2)]" />
              <div className="skeleton-shimmer h-3 w-full rounded-2xl bg-[var(--surface-2)]" />
              <div className="skeleton-shimmer h-3 w-full rounded-2xl bg-[var(--surface-2)]" />
            </div>
          </div>
        ))}
      </Container>
    </>
  );
}