"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { PasswordField } from "./password-field";
import { useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { isIranMobile } from "@/lib/phone";
import { PageLoader } from "@/components/ui/page-loader";

export function LoginForm({
  mode = "page",
  next = "/account",
  idPrefix = "",
  onSuccess,
  onSwitchToRegister,
}: {
  mode?: "page" | "modal";
  next?: string;
  idPrefix?: string;
  onSuccess?: () => void;
  onSwitchToRegister?: () => void;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!hydrated || !user || mode !== "page") return;
    router.replace(next);
  }, [hydrated, mode, next, router, user]);

  if (!hydrated || user) {
    return mode === "page" ? <PageLoader compact /> : null;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const phone = String(form.get("phone") ?? "");
    const password = String(form.get("password") ?? "");

    if (!isIranMobile(phone)) {
      setError("شماره موبایل را با ۰۹ شروع کنید؛ ۱۱ رقم.");
      return;
    }
    if (password.length < 6) {
      setError("رمز عبور حداقل ۶ کاراکتر باشد.");
      return;
    }

    setError("");
    setPending(true);
    const ok = login(phone, password);
    setPending(false);
    if (!ok) {
      setError("شماره موبایل یا رمز عبور اشتباه است.");
      return;
    }
    if (mode === "page") router.push(next);
    else onSuccess?.();
  }

  const registerLink = onSwitchToRegister ? (
    <button
      type="button"
      className="font-medium text-gold-deep hover:underline dark:text-gold-soft"
      onClick={onSwitchToRegister}
    >
      ثبت‌نام کنید
    </button>
  ) : (
    <Link href="/register" className="font-medium text-gold-deep hover:underline dark:text-gold-soft">
      ثبت‌نام کنید
    </Link>
  );

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <Label htmlFor={`${idPrefix}phone`}>موبایل</Label>
        <Input
          id={`${idPrefix}phone`}
          name="phone"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="۰۹۱۲۰۰۰۰۰۰۰"
          required
        />
      </div>
      <PasswordField
        id={`${idPrefix}password`}
        name="password"
        label="رمز عبور"
        autoComplete="current-password"
      />
      {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={pending}>
        ورود به حساب
      </Button>
      <p className="text-center text-sm text-[var(--muted)]">حساب ندارید؟ {registerLink}</p>
      <p className="text-center text-[11px] leading-5 text-[var(--muted)]">
        نسخه نمایشی است؛ ورود به سرور متصل نیست و اطلاعات فقط روی همین دستگاه ذخیره می‌شود.
      </p>
    </form>
  );
}

export function LoginPageForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/account";
  return <LoginForm next={next} />;
}
