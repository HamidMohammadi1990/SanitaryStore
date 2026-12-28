import { cn } from "@/lib/cn";

/** شکل مارک خورشید — مختصات ثابت برای SSR */
const RAY_LONG = "M20 3.6L22.1 15.4L20 13.8L17.9 15.4Z";
const RAY_SHORT = "M20 6.4L21.45 15.2L20 14.1L18.55 15.2Z";

const RAYS: ReadonlyArray<{ d: string; rotate: number }> = [
  { d: RAY_LONG, rotate: 0 },
  { d: RAY_SHORT, rotate: 45 },
  { d: RAY_LONG, rotate: 90 },
  { d: RAY_SHORT, rotate: 135 },
  { d: RAY_LONG, rotate: 180 },
  { d: RAY_SHORT, rotate: 225 },
  { d: RAY_LONG, rotate: 270 },
  { d: RAY_SHORT, rotate: 315 },
];

export function KhorshidMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-full", className)}
      fill="none"
      aria-hidden
    >
      <circle cx="20" cy="20" r="16.25" stroke="currentColor" strokeWidth="0.65" opacity="0.22" />
      <circle cx="20" cy="20" r="12.75" stroke="currentColor" strokeWidth="0.5" opacity="0.14" />
      <g fill="currentColor">
        {RAYS.map((ray) => (
          <path key={ray.rotate} d={ray.d} transform={`rotate(${ray.rotate} 20 20)`} opacity="0.92" />
        ))}
        <circle cx="20" cy="20" r="8.25" />
        <circle cx="20" cy="20" r="6.4" stroke="currentColor" strokeWidth="0.4" opacity="0.18" />
        <ellipse cx="20" cy="18.15" rx="2.5" ry="1.75" className="fill-white/15 dark:fill-ink/10" />
      </g>
    </svg>
  );
}