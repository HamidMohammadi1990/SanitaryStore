"use client";

import dynamic from "next/dynamic";
import { useId, useRef, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { SearchQueryInput } from "./search-query-input";
import { SearchModalSkeleton } from "./search-modal-skeleton";
import { cn } from "@/lib/cn";

const SearchModal = dynamic(
  () => import("./search-modal").then((mod) => ({ default: mod.SearchModal })),
  { ssr: false, loading: () => <SearchModalSkeleton /> },
);

export function SearchBox({
  className = "",
  onNavigate,
  variant = "field",
}: {
  className?: string;
  onNavigate?: () => void;
  variant?: "field" | "icon";
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  function openModal() {
    setOpen(true);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    openModal();
  }

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          className={cn(
            "relative grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:border-gold",
            className,
          )}
          aria-label="جستجو"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={openModal}
        >
          <Search className="size-4" />
        </button>
      ) : (
        <form onSubmit={onSubmit} className={className} role="search">
          <SearchQueryInput
            id={inputId}
            inputRef={inputRef}
            value={query}
            onChange={(value) => {
              setQuery(value);
              openModal();
            }}
            onFocus={openModal}
            placeholder="جستجوی شیرآلات، هود، روشویی..."
            inputClassName="h-11 rounded-full bg-[var(--surface)]"
            aria-haspopup="dialog"
            aria-expanded={open}
          />
        </form>
      )}
      {open ? (
        <SearchModal
          open
          query={query}
          onQueryChange={setQuery}
          onClose={() => setOpen(false)}
          onNavigate={onNavigate}
        />
      ) : null}
    </>
  );
}
