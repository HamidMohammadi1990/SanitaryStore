"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";

export function AccountLink() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const href = hydrated && user ? "/account" : "/login";
  const label = hydrated && user ? "حساب کاربری" : "ورود";

  return (
    <Link
      href={href}
      className="relative grid size-10 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:border-gold"
      aria-label={label}
    >
      <User className="size-4" />
    </Link>
  );
}
