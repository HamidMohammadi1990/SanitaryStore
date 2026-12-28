import { cn } from "@/lib/cn";

const MESSAGES = {
  default: "در حال آماده‌سازی فروشگاه خورشید…",
  products: "در حال بارگذاری محصولات…",
  product: "در حال نمایش جزئیات محصول…",
  brands: "در حال بارگذاری برندها…",
  brand: "در حال نمایش برند…",
  categories: "در حال بارگذاری دسته‌بندی…",
  blog: "در حال بارگذاری مطالب مجله…",
  article: "در حال آماده‌سازی مقاله…",
  services: "در حال بارگذاری خدمات نصب…",
  search: "در حال جستجو…",
} as const;

export type LoaderVariant = keyof typeof MESSAGES;

export function PageLoader({
  variant = "default",
  className,
  compact,
}: {
  variant?: LoaderVariant;
  className?: string;
  compact?: boolean;
}) {
  const message = MESSAGES[variant];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-4 text-center",
        compact ? "min-h-[16rem] py-10" : "min-h-[42vh] py-16",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="loader-sun relative mb-6 grid size-16 place-items-center">
        <span className="loader-sun-glow absolute inset-0 rounded-full" aria-hidden />
        <svg viewBox="0 0 32 32" className="loader-sun-icon relative size-10 text-gold" fill="none" aria-hidden>
          <circle cx="16" cy="16" r="5.5" fill="currentColor" />
          <g className="loader-sun-rays" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <line x1="24.2" y1="16" x2="28.4" y2="16" />
            <line x1="23.1" y1="20.1" x2="26.7" y2="22.3" />
            <line x1="20.1" y1="23.1" x2="22.3" y2="26.7" />
            <line x1="16" y1="24.2" x2="16" y2="28.4" />
            <line x1="11.9" y1="23.1" x2="9.7" y2="26.7" />
            <line x1="8.9" y1="20.1" x2="5.3" y2="22.3" />
            <line x1="7.8" y1="16" x2="3.6" y2="16" />
            <line x1="8.9" y1="11.9" x2="5.3" y2="9.7" />
            <line x1="11.9" y1="8.9" x2="9.7" y2="5.3" />
            <line x1="16" y1="7.8" x2="16" y2="3.6" />
            <line x1="20.1" y1="8.9" x2="22.3" y2="5.3" />
            <line x1="23.1" y1="11.9" x2="26.7" y2="9.7" />
          </g>
        </svg>
      </div>
      <p className="text-sm font-medium text-[var(--foreground)]">{message}</p>
      <p className="mt-2 text-xs text-[var(--muted)]">لطفاً چند لحظه صبر کنید</p>
      <div className="loader-bar mt-8 h-0.5 w-48 max-w-full overflow-hidden rounded-full bg-[var(--line)]">
        <div className="loader-bar-fill h-full rounded-full bg-gold" />
      </div>
      <span className="sr-only">{message}</span>
    </div>
  );
}