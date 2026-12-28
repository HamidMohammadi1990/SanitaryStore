"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";
import { Logo } from "@/components/layout/logo";

export function AuthModal({
  open,
  onClose,
  reason = "برای ثبت نظر وارد حساب شوید.",
}: {
  open: boolean;
  onClose: () => void;
  reason?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<"login" | "register">("login");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) setTab("login");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
        aria-label="بستن ورود"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative z-10 max-h-[min(92dvh,40rem)] w-full max-w-md overflow-y-auto rounded-t-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-hover)] sm:rounded-[1.5rem] sm:p-7"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <Logo compact />
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-gold hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" />
          </button>
        </div>
        <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">
          {tab === "login" ? "Sign in" : "Join us"}
        </p>
        <h2 id="auth-modal-title" className="heading-display mt-1 text-2xl font-semibold">
          {tab === "login" ? "ورود به خورشید" : "عضویت در خورشید"}
        </h2>
        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{reason}</p>
        <div className="mt-6">
          {tab === "login" ? (
            <LoginForm
              mode="modal"
              idPrefix="auth-modal-"
              onSuccess={onClose}
              onSwitchToRegister={() => setTab("register")}
            />
          ) : (
            <RegisterForm
              mode="modal"
              idPrefix="auth-modal-reg-"
              onSuccess={onClose}
              onSwitchToLogin={() => setTab("login")}
            />
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
