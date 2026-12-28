import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

export function withPageParam(
  pathname: string,
  current: { [key: string]: string | string[] | undefined },
  page: number,
): string {
  const next = new URLSearchParams();
  for (const [key, value] of Object.entries(current)) {
    if (key === "page") continue;
    if (typeof value === "string" && value) next.set(key, value);
  }
  if (page > 1) next.set("page", String(page));
  const query = next.toString();
  return query ? `${pathname}?${query}` : pathname;
}

function pageItems(current: number, total: number): Array<number | "gap"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const marked = new Set([1, total, current - 1, current, current + 1]);
  const ordered = [...marked].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);

  const items: Array<number | "gap"> = [];
  for (const n of ordered) {
    const prev = items[items.length - 1];
    if (typeof prev === "number" && n - prev > 1) items.push("gap");
    items.push(n);
  }
  return items;
}

export function Pagination({
  page,
  pageCount,
  total,
  pageSize,
  hrefFor,
  itemLabel = "محصول",
}: {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  hrefFor: (page: number) => string;
  itemLabel?: string;
}) {
  if (pageCount <= 1 || total <= pageSize) return null;

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const prev = page > 1 ? hrefFor(page - 1) : null;
  const next = page < pageCount ? hrefFor(page + 1) : null;

  return (
    <nav
      className="mt-10 flex flex-col items-center gap-4 border-t border-[var(--line)] pt-8"
      aria-label="صفحه‌بندی"
    >
      <p className="text-xs text-[var(--muted)]">
        نمایش {formatNumber(from)} تا {formatNumber(to)} از {formatNumber(total)} {itemLabel}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {prev ? (
          <Link
            href={prev}
            rel="prev"
            className={navBtnClass()}
            aria-label="صفحه قبل"
          >
            <ChevronRight className="size-4" aria-hidden />
            قبلی
          </Link>
        ) : (
          <span className={navBtnClass(true)} aria-disabled>
            <ChevronRight className="size-4" aria-hidden />
            قبلی
          </span>
        )}

        {pageItems(page, pageCount).map((item, index) =>
          item === "gap" ? (
            <span key={`gap-${index}`} className="px-1.5 text-sm text-[var(--muted)]">
              …
            </span>
          ) : (
            <Link
              key={item}
              href={hrefFor(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                "grid size-10 place-items-center rounded-full text-sm font-medium transition",
                item === page
                  ? "bg-gold text-ink shadow-[0_8px_20px_-8px_rgba(196,163,90,0.55)]"
                  : "border border-[var(--line)] bg-[var(--surface)] text-[var(--foreground)] hover:border-gold/50",
              )}
            >
              {formatNumber(item)}
            </Link>
          ),
        )}

        {next ? (
          <Link href={next} rel="next" className={navBtnClass()} aria-label="صفحه بعد">
            بعدی
            <ChevronLeft className="size-4" aria-hidden />
          </Link>
        ) : (
          <span className={navBtnClass(true)} aria-disabled>
            بعدی
            <ChevronLeft className="size-4" aria-hidden />
          </span>
        )}
      </div>
    </nav>
  );
}

function navBtnClass(disabled = false) {
  return cn(
    "inline-flex h-10 items-center gap-1 rounded-full border px-4 text-xs font-medium transition",
    disabled
      ? "pointer-events-none border-[var(--line)] text-[var(--muted)] opacity-45"
      : "border-[var(--line)] bg-[var(--surface)] hover:border-gold/50 hover:text-gold-deep dark:hover:text-gold-soft",
  );
}
