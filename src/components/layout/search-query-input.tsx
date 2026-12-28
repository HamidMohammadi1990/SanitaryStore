"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { RefObject } from "react";

export function SearchQueryInput({
  value,
  onChange,
  placeholder,
  id,
  inputRef,
  className,
  inputClassName,
  onFocus,
  autoComplete = "off",
  "aria-expanded": ariaExpanded,
  "aria-haspopup": ariaHaspopup,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  id?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  className?: string;
  inputClassName?: string;
  onFocus?: () => void;
  autoComplete?: string;
  "aria-expanded"?: boolean;
  "aria-haspopup"?: "dialog" | boolean;
}) {
  function clear() {
    onChange("");
    inputRef?.current?.focus();
  }

  const hasText = value.length > 0;

  return (
    <label className={cn("relative block", className)} htmlFor={id}>
      <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--muted)]" />
      {hasText ? (
        <button
          type="button"
          onClick={clear}
          className="absolute top-1/2 left-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-foreground"
          aria-label="پاک کردن جستجو"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : null}
      <input
        ref={inputRef}
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-haspopup={ariaHaspopup}
        aria-expanded={ariaExpanded}
        className={cn(
          "w-full border border-[var(--line)] bg-[var(--surface)] text-sm outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/20",
          hasText ? "pl-10" : "pl-4",
          "pr-10",
          inputClassName,
        )}
      />
    </label>
  );
}