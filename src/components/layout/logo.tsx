import Link from "next/link";
import { cn } from "@/lib/cn";
import { KhorshidMark } from "@/components/brand/khorshid-mark";

export function Logo({
  className,
  compact = false,
  variant = "default",
}: {
  className?: string;
  compact?: boolean;
  /** پس‌زمینهٔ تیره (فوتر) یا روشن ثابت (پنل) */
  variant?: "default" | "onDark" | "onLight";
}) {
  const onDark = variant === "onDark";
  const onLight = variant === "onLight";

  return (
    <Link
      href="/"
      aria-label="خورشید — صفحه اصلی"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-2xl transition duration-300",
          onDark
            ? "bg-linear-to-br from-gold via-[#d4b76a] to-[#a8873f] text-ink shadow-[0_8px_24px_-8px_rgba(196,163,90,0.55)] ring-1 ring-white/20 group-hover:ring-white/35"
            : cn(
                "bg-linear-to-br from-ink via-[#1e1a14] to-[#12100d] text-gold",
                "shadow-[0_8px_28px_-10px_rgba(196,163,90,0.45)] ring-1 ring-gold/25 group-hover:ring-gold/45",
                !onLight && "dark:from-gold dark:via-[#d4b76a] dark:to-[#a8873f] dark:text-ink dark:ring-ink/15",
              ),
        )}
      >
        <span
          className={cn(
            "pointer-events-none absolute inset-0",
            onDark ? "opacity-30" : "opacity-40 dark:opacity-25",
          )}
          style={{
            background: onDark
              ? "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.35), transparent 58%)"
              : "radial-gradient(circle at 35% 28%, rgba(230,211,163,0.35), transparent 55%)",
          }}
          aria-hidden
        />
        <KhorshidMark className="relative size-[1.65rem]" />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "heading-display block font-display text-[1.7rem] tracking-wide",
            onDark ? "text-ivory" : onLight && "text-ink",
          )}
        >
          خورشید
        </span>
        {compact ? null : (
          <span
            className={cn(
              "mt-0.5 block text-[10px] tracking-[0.38em] uppercase",
              onDark ? "text-gold-soft" : "font-semibold text-gold-deep dark:text-gold-soft",
            )}
          >
            Khorshid
          </span>
        )}
      </span>
    </Link>
  );
}