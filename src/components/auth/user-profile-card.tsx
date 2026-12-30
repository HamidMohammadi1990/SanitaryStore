import { cn } from "@/lib/cn";
import { authRoleLabel, profileInitials } from "@/lib/auth-labels";
import { formatMobileDisplay } from "@/lib/phone";
import type { AuthUser } from "@/store/auth.store";

export function UserProfileCard({
  user,
  className,
  compact,
}: {
  user: AuthUser;
  className?: string;
  compact?: boolean;
}) {
  const role = authRoleLabel(user.role);

  if (compact) {
    return (
      <div
        className={cn(
          "min-w-0 max-w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)]/80 p-4",
          className,
        )}
      >
        <div className="flex items-start gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold/15 text-sm font-bold text-gold-deep dark:text-gold-soft">
            {profileInitials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-6">{user.name}</p>
            <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]" dir="ltr">
              {formatMobileDisplay(user.phone)}
            </p>
            <span className="mt-2 inline-flex rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted)]">
              {role}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("soft-card p-5 sm:p-6", className)}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gold/15 text-xl font-bold text-gold-deep dark:text-gold-soft">
          {profileInitials(user.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-wide text-gold-deep dark:text-gold-soft">اطلاعات کاربر</p>
          <h2 className="heading-display mt-1 text-xl font-semibold sm:text-2xl">{user.name}</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-3">
              <dt className="text-[var(--muted)]">شماره موبایل</dt>
              <dd className="font-medium" dir="ltr">
                {formatMobileDisplay(user.phone)}
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-3">
              <dt className="text-[var(--muted)]">نقش</dt>
              <dd>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    user.role === "admin"
                      ? "bg-gold/20 text-gold-deep dark:text-gold-soft"
                      : "bg-[var(--surface-2)] text-[var(--muted)]",
                  )}
                >
                  {role}
                </span>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="text-[var(--muted)]">وضعیت</dt>
              <dd className="font-medium text-emerald-700 dark:text-emerald-300">وارد شده</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}