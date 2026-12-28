"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { SearchModal } from "./search-modal";
import { SearchQueryInput } from "./search-query-input";

export function SearchBox({
  className = "",
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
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
      <SearchModal
        open={open}
        query={query}
        onQueryChange={setQuery}
        onClose={() => setOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
}