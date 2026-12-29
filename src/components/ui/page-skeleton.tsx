import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

export function Bone({ className }: { className?: string }) {
  return (
    <div
      className={cn("skeleton-shimmer rounded-2xl bg-[var(--surface-2)]", className)}
      aria-hidden
    />
  );
}

export function SearchResultRowSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-2xl px-2 py-2">
      <Bone className="size-14 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1 space-y-2">
        <Bone className="h-4 w-[78%]" />
        <Bone className="h-3 w-[52%]" />
        <Bone className="mt-1 h-3 w-20" />
      </div>
    </div>
  );
}

function SearchResultSectionSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <section aria-hidden>
      <div className="mb-2 flex items-center gap-2 px-1">
        <Bone className="size-3.5 rounded-md" />
        <Bone className="h-3 w-20" />
        <Bone className="h-5 w-8 rounded-full" />
      </div>
      <ul className="space-y-1.5">
        {Array.from({ length: rows }).map((_, i) => (
          <li key={i}>
            <SearchResultRowSkeleton />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SearchModalBodySkeleton() {
  return (
    <div className="space-y-6" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">در حال جستجو…</span>
      <SearchResultSectionSkeleton rows={2} />
      <SearchResultSectionSkeleton rows={4} />
    </div>
  );
}

export function SearchPageSkeleton() {
  return (
    <>
      <HeroPageSkeleton />
      <Container className="py-10">
        <Bone className="mx-auto mb-8 h-11 w-full max-w-lg rounded-full" />
        <ProductGridSkeleton count={6} />
      </Container>
    </>
  );
}

export function CartLineSkeleton() {
  return (
    <article className="flex gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-4 sm:gap-5 sm:p-5">
      <Bone className="size-24 shrink-0 rounded-2xl sm:size-32" />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Bone className="h-5 w-[85%]" />
        <Bone className="h-6 w-24 rounded-full" />
        <div className="mt-auto flex items-center justify-between gap-3">
          <Bone className="h-10 w-28 rounded-full" />
          <Bone className="h-6 w-24" />
        </div>
      </div>
    </article>
  );
}

export function CartPageSkeleton() {
  return (
    <div
      className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)] lg:items-start"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">در حال بارگذاری سبد خرید…</span>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <CartLineSkeleton key={i} />
        ))}
      </div>
      <aside className="soft-card space-y-4 p-6">
        <Bone className="h-4 w-32" />
        <Bone className="h-8 w-40" />
        <Bone className="h-2 w-full rounded-full" />
        <Bone className="h-12 w-full rounded-2xl" />
      </aside>
    </div>
  );
}

export function CheckoutPageSkeleton() {
  return (
    <div
      className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">در حال بارگذاری فرم تسویه…</span>
      <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <Bone className="h-8 w-36" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Bone className="h-3 w-24" />
            <Bone className="h-11 w-full rounded-2xl" />
          </div>
        ))}
        <Bone className="h-24 w-full rounded-2xl" />
      </div>
      <aside className="h-fit space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <Bone className="h-4 w-16" />
        <Bone className="h-8 w-32" />
        <Bone className="h-12 w-full rounded-2xl" />
      </aside>
    </div>
  );
}

export function WishlistPageSkeleton() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">در حال بارگذاری علاقه‌مندی‌ها…</span>
      <Bone className="mb-8 h-[5.5rem] rounded-[1.5rem] sm:h-24" />
      <ProductGridSkeleton count={4} />
    </div>
  );
}

export function ProductTabsSkeleton() {
  return (
    <div className="mt-14 space-y-5 sm:mt-16" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">در حال بارگذاری جزئیات محصول…</span>
      <Bone className="h-11 w-full max-w-lg" />
      <div className="space-y-3 pt-2">
        <Bone className="h-4 w-full" />
        <Bone className="h-4 w-[92%]" />
        <Bone className="h-4 w-[84%]" />
        <Bone className="h-4 w-[76%]" />
      </div>
    </div>
  );
}

export function ProductRelatedSkeleton() {
  return (
    <div
      className="mt-16 border-t border-[var(--line)] pt-10 sm:mt-20"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">در حال بارگذاری محصولات مرتبط…</span>
      <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
        <Bone className="mx-auto size-12 rounded-2xl" />
        <Bone className="mx-auto h-8 w-48" />
        <Bone className="mx-auto h-4 w-full max-w-md" />
      </div>
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="soft-card w-[16.5rem] shrink-0 overflow-hidden">
            <Bone className="aspect-[4/5] w-full rounded-none" />
            <div className="space-y-2 p-4">
              <Bone className="h-3 w-16" />
              <Bone className="h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InstallationFormSkeleton() {
  return (
    <div
      className="soft-card space-y-5 rounded-[var(--radius-card)] p-6 sm:p-8"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">در حال بارگذاری فرم درخواست نصب…</span>
      <Bone className="h-8 w-2/3" />
      <Bone className="h-4 w-full" />
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Bone className="h-3 w-28" />
          <Bone className="h-11 w-full rounded-2xl" />
        </div>
      ))}
      <Bone className="h-12 w-full rounded-2xl" />
    </div>
  );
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