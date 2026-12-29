import { normalizeMobile } from "@/lib/phone";
import type { AuthRole } from "@/store/auth.store";

/** حساب‌های نمایشی؛ فقط برای تست محلی — در پروداکشن واقعی جایگزین API شود. */
const DEMO_ACCOUNTS = [
  {
    phone: "09307653782",
    password: "123456",
    name: "مدیر خورشید",
    role: "admin" as const satisfies AuthRole,
  },
] as const;

export function isDemoAccountPhone(phone: string) {
  const normalized = normalizeMobile(phone);
  return DEMO_ACCOUNTS.some((item) => item.phone === normalized);
}

export function verifyDemoLogin(phone: string, password: string) {
  const normalized = normalizeMobile(phone);
  const account = DEMO_ACCOUNTS.find(
    (item) => item.phone === normalized && item.password === password,
  );
  if (!account) return null;
  return {
    name: account.name,
    phone: normalized,
    role: account.role,
  };
}