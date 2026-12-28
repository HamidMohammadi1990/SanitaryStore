"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { PasswordField } from "./password-field";
import { useAuthStore } from "@/store/auth.store";
import { useHydrated } from "@/hooks/use-hydrated";
import { isIranMobile } from "@/lib/phone";
import { PageLoader } from "@/components/ui/page-loader";

export function RegisterForm({
  mode = "page",
  idPrefix = "",
  onSuccess,
  onSwitchToLogin,
}: {
  mode?: "page" | "modal";
  idPrefix?: string;
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const register = useAuthStore((state) => state.register);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!hydrated || !user || mode !== "page") return;
    router.replace("/account");
  }, [hydrated, mode, router, user]);

  if (!hydrated || user) {
    return mode === "page" ? <PageLoader compact /> : null;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "");
    const password = String(form.get("password") ?? "");
    const confirm = String(form.get("confirm") ?? "");

    if (name.length < 3) {
      setError("نام را کامل وارد کنید.");
      return;
    }
    if (!isIranMobile(phone)) {
      setError("شماره موبایل را با ۰۹ شروع کنید؛ ۱۱ رقم.");
      return;
    }
    if (password.length < 6) {
      setError("رمز عبور حداقل ۶ کاراکتر باشد.");
      return;
    }
    if (password !== confirm) {
      setError("تکرار رمز با رمز عبور یکسان نیست.");
      return;
    }

    setError("");
    setPending(true);
    register({ name, phone });
    if (mode === "page") router.push("/account");
    else onSuccess?.();
  }

  const loginLink = onSwitchToLogin ? (
    <button
      type="button"
      className="font-medium text-gold-deep hover:underline dark:text-gold-soft"
      onClick={onSwitchToLogin}
    >
      وارد شوید
    </button>
  ) : (
    <Link href="/login" className="font-medium text-gold-deep hover:underline dark:text-gold-soft">
      وارد شوید
    </Link>
  );

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <Label htmlFor={`${idPrefix}name`}>نام و نام خانوادگی</Label>
        <Input
          id={`${idPrefix}name`}
          name="name"
          autoComplete="name"
          required
          placeholder="مثلاً سارا محمدی"
        />
      </div>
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
        autoComplete="new-password"
      />
      <PasswordField
        id={`${idPrefix}confirm`}
        name="confirm"
        label="تکرار رمز عبور"
        autoComplete="new-password"
      />
      {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={pending}>
        ایجاد حساب
      </Button>
      <p className="text-center text-sm text-[var(--muted)]">قبلاً عضو شده‌اید؟ {loginLink}</p>
      <p className="text-center text-[11px] leading-5 text-[var(--muted)]">
        نسخه نمایشی است؛ حساب واقعی ساخته نمی‌شود و اطلاعات فقط روی همین دستگاه می‌ماند.
      </p>
    </form>
  );
}
