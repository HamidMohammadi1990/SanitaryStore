import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export function SortRadioList<T extends string>({
  value,
  onChange,
  label,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  label: string;
  options: { value: T; label: string; hint?: string; icon: LucideIcon }[];
}) {
  return (
    <div role="radiogroup" aria-label={label} className="space-y-1.5">
      {options.map((opt) => {
        const active = value === opt.value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-right transition-all",
              active
                ? "border-gold/60 bg-gold/12 shadow-[inset_0_0_0_1px_rgba(196,163,90,0.12)]"
                : "border-transparent bg-[var(--surface-2)]/80 hover:border-[var(--line)]",
            )}
          >
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg border",
                active
                  ? "border-gold/40 bg-gold/20 text-gold-deep dark:text-gold-soft"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]",
              )}
            >
              <Icon className="size-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className={cn("block text-sm font-medium", active && "text-gold-deep dark:text-gold-soft")}>
                {opt.label}
              </span>
              {opt.hint ? <span className="block text-[11px] text-[var(--muted)]">{opt.hint}</span> : null}
            </span>
            <span
              className={cn(
                "size-4 shrink-0 rounded-full border-2",
                active ? "border-gold bg-gold" : "border-[var(--line)]",
              )}
              aria-hidden
            />
          </button>
        );
      })}
    </div>
  );
}
