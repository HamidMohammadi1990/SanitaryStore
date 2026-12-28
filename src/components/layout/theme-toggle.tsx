"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useHydrated } from "@/hooks/use-hydrated";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const hydrated = useHydrated();
  const current = hydrated ? (resolvedTheme ?? theme) : "light";
  const isDark = current === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:border-gold"
      aria-label={isDark ? "حالت روز" : "حالت شب"}
    >
      {isDark ? <Sun className="size-4 text-gold" /> : <Moon className="size-4" />}
    </button>
  );
}
