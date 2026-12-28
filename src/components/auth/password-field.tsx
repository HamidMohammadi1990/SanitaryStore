"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input, Label } from "@/components/ui/input";

export function PasswordField({
  id,
  name,
  label,
  autoComplete,
  placeholder,
}: {
  id: string;
  name?: string;
  label: string;
  autoComplete: string;
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          name={name ?? id}
          type={visible ? "text" : "password"}
          required
          minLength={6}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="pe-12"
        />
        <button
          type="button"
          className="absolute top-1/2 left-3 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[var(--muted)] transition hover:text-gold-deep dark:hover:text-gold-soft"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? "پنهان کردن رمز" : "نمایش رمز"}
        >
          {visible ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
