"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

const SHOW_AFTER_PX = 420;

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="برگشت به بالا"
      className={cn(
        "fixed z-[72] flex size-11 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-gold-deep shadow-[var(--shadow-hover)] backdrop-blur-sm transition-all duration-300 dark:text-gold-soft",
        "hover:border-gold hover:bg-gold/10 active:scale-95",
        "max-lg:bottom-[calc(5.85rem+env(safe-area-inset-bottom))] max-lg:start-4",
        "lg:bottom-6 lg:start-6 lg:size-12",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="size-5" strokeWidth={2.25} aria-hidden />
    </button>
  );
}