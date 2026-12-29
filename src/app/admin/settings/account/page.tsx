"use client";

import { isAdmin, useAuthStore } from "@/store/auth.store";
import { formatMobileDisplay } from "@/lib/phone";
import { authRoleLabel } from "@/lib/auth-labels";
import { useHydrated } from "@/hooks/use-hydrated";
import { PageLoader } from "@/components/ui/page-loader";

export default function AdminAccountSettingsPage() {
  const hydrated = useHydrated();
  const user = useAuthStore((s) => s.user);

  if (!hydrated) {
    return (
      <div className="grid min-h-40 place-items-center">
        <PageLoader compact />
      </div>
    );
  }

  if (!user || !isAdmin(user)) return null;

  return (
    <div className="max-w-xl">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <h2 className="text-sm font-semibold">حساب مدیر</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <Row label="نام" value={user.name} />
          <Row label="نقش" value={authRoleLabel(user.role)} />
          <Row label="موبایل" value={formatMobileDisplay(user.phone)} ltr />
        </dl>
      </div>
      <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
        این صفحه نمایشی است. ویرایش حساب به سرور متصل نیست.
      </p>
    </div>
  );
}

function Row({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-3 last:border-0 last:pb-0">
      <dt className="text-[var(--muted)]">{label}</dt>
      <dd className="text-end font-medium" dir={ltr ? "ltr" : undefined}>
        {value}
      </dd>
    </div>
  );
}
