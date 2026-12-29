import { SITE } from "@/lib/constants";

export default function AdminSettingsPage() {
  return (
    <div className="max-w-xl space-y-4">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <h2 className="text-sm font-semibold">فروشگاه</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <Row label="نام" value={SITE.name} />
          <Row label="تلفن" value={SITE.phone} ltr />
          <Row label="ایمیل" value={SITE.email} ltr />
          <Row label="آدرس" value={SITE.address} />
          <Row label="ساعات" value={SITE.hours} />
        </dl>
      </div>
      <p className="text-xs leading-6 text-[var(--muted)]">
        این صفحه نمایشی است. ذخیره تنظیمات به سرور متصل نیست.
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