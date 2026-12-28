import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

function Bone({ className }: { className?: string }) {
  return <div className={cn("skeleton-shimmer rounded-2xl bg-[var(--surface-2)]", className)} />;
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="soft-card overflow-hidden">
          <Bone className="aspect-[4/5] w-full rounded-none" />
          <div className="space-y-2 p-4">
            <Bone className="h-2 w-16" />
            <Bone className="h-4 w-full" />
            <Bone className="h-3 w-[85%]" />
            <Bone className="mt-3 h-5 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CatalogPageSkeleton() {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
      <Bone className="hidden h-[36rem] w-72 shrink-0 lg:block" />
      <div className="min-w-0 flex-1 space-y-5">
        <Bone className="h-12 w-full lg:hidden" />
        <Bone className="h-4 w-32" />
        <ProductGridSkeleton />
      </div>
    </div>
  );
}

export function HeroPageSkeleton({ tall }: { tall?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-[var(--surface-2)]", tall ? "h-[22rem]" : "h-[14rem]")}>
      <div className="skeleton-shimmer absolute inset-0 opacity-60" />
      <Container className="relative flex h-full flex-col justify-end pb-10">
        <Bone className="mb-3 h-6 w-28" />
        <Bone className="h-10 w-2/3 max-w-md" />
        <Bone className="mt-4 h-4 w-full max-w-sm" />
      </Container>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <>
      <Container className="py-10">
        <Bone className="mb-6 h-3 w-48" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Bone className="aspect-square w-full" />
          <div className="space-y-4">
            <Bone className="h-8 w-40" />
            <Bone className="h-10 w-full" />
            <Bone className="h-4 w-3/4" />
            <Bone className="h-24 w-full" />
            <Bone className="h-12 w-full" />
          </div>
        </div>
      </Container>
    </>
  );
}

export function BrandDetailSkeleton() {
  return (
    <>
      <HeroPageSkeleton />
      <Container className="py-8">
        <Bone className="soft-card mx-auto mb-10 h-40 max-w-xl w-full" />
        <ProductGridSkeleton count={8} />
      </Container>
    </>
  );
}

export function ArticleSkeleton() {
  return (
    <>
      <Bone className="h-[42vh] min-h-72 w-full rounded-none" />
      <Container className="grid gap-8 py-12 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-4">
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-[90%]" />
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-[80%]" />
        </div>
        <Bone className="h-48 w-full" />
      </Container>
    </>
  );
}

export function BrandsGridSkeleton() {
  return (
    <Container className="py-12">
      <div className="soft-card mb-12 grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Bone className="size-11 rounded-2xl" />
            <div className="space-y-2">
              <Bone className="h-6 w-10" />
              <Bone className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-[1.75rem] border border-[var(--line)] lg:grid lg:grid-cols-2">
        <Bone className="min-h-52 rounded-none" />
        <div className="space-y-3 p-8">
          <Bone className="h-3 w-20" />
          <Bone className="h-8 w-36" />
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-[80%]" />
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-[1.5rem] border border-[var(--line)]">
            <Bone className="aspect-[2.4/1] w-full rounded-none" />
            <div className="space-y-3 p-6">
              <Bone className="h-3 w-16" />
              <Bone className="h-6 w-24" />
              <Bone className="h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}