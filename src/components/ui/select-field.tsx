"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type SelectOption = {
  value: string;
  label: string;
  hint?: string;
};

export function SelectField({
  id,
  name,
  label,
  options,
  defaultValue,
  required,
  icon: Icon,
}: {
  id?: string;
  name: string;
  label?: string;
  options: SelectOption[];
  defaultValue?: string;
  required?: boolean;
  icon?: LucideIcon;
}) {
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue ?? options[0]?.value ?? "");
  const selected = options.find((item) => item.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(next: string) {
    setValue(next);
    setOpen(false);
  }

  return (
    <div ref={wrapRef} className="relative">
      <input type="hidden" id={id} name={name} value={value} required={required} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center gap-3 rounded-2xl border bg-[var(--surface)] py-2.5 ps-2.5 pe-3 text-start transition",
          "hover:border-gold/40 dark:bg-[var(--surface-2)]",
          open
            ? "border-gold/55 shadow-[0_0_0_3px_rgba(196,163,90,0.16)]"
            : "border-[var(--line)]",
        )}
      >
        {Icon ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-deep dark:text-gold-soft">
            <Icon className="size-4" aria-hidden />
          </span>
        ) : null}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{selected?.label}</span>
          {selected?.hint ? (
            <span className="mt-0.5 block truncate text-[11px] text-[var(--muted)]">{selected.hint}</span>
          ) : null}
        </span>
        <span
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)] transition",
            open && "rotate-180 border-gold/40 text-gold-deep dark:text-gold-soft",
          )}
        >
          <ChevronDown className="size-4" aria-hidden />
        </span>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute inset-x-0 top-[calc(100%+0.4rem)] z-30 max-h-64 overflow-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-hover)] dark:bg-[var(--surface-2)]"
        >
          {options.map((option) => {
            const active = option.value === value;
            return (
              <li key={option.value} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => pick(option.value)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-start transition",
                    active ? "bg-gold/15" : "hover:bg-[var(--surface-2)] dark:hover:bg-white/5",
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{option.label}</span>
                    {option.hint ? (
                      <span className="mt-0.5 block text-[11px] text-[var(--muted)]">{option.hint}</span>
                    ) : null}
                  </span>
                  {active ? (
                    <Check className="size-4 shrink-0 text-gold-deep dark:text-gold-soft" aria-hidden />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
