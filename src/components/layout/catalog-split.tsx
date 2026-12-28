import type { ReactNode } from "react";

export function CatalogSplit({
  sidebar,
  children,
}: {
  sidebar: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
      {sidebar}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function CatalogSidebar({ children }: { children: ReactNode }) {
  return <div className="hidden lg:sticky lg:top-24 lg:block lg:w-72 lg:shrink-0">{children}</div>;
}

export function CatalogSidebarFallback() {
  return <div className="skeleton-shimmer soft-card hidden h-[36rem] lg:block lg:w-72" />;
}

export function CatalogMobileFiltersFallback() {
  return <div className="skeleton-shimmer soft-card mb-5 h-12 lg:hidden" />;
}

export function ResultCountLine({
  countLabel,
  summary,
}: {
  countLabel: string;
  summary?: string;
}) {
  return (
    <p className="text-sm text-[var(--muted)]">
      {countLabel}
      {summary ? <span className="text-foreground"> — {summary}</span> : null}
    </p>
  );
}
