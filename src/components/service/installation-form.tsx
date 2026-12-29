"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MapPin, Package } from "lucide-react";
import type { ServicePackage } from "@/models";
import { serviceCities } from "@/data/service-packages";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { SelectField } from "@/components/ui/select-field";
import { JalaliDatePicker } from "@/components/ui/jalali-date-picker";
import { submitInstallationRequest } from "@/services/installation.actions";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { SectionTitleChip } from "@/components/ui/section-title-chip";

function FormSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("space-y-4", className)}>
      <legend className="mb-1 block w-full border-b border-[var(--line)] pb-3">
        <span className="text-sm font-semibold text-foreground">{title}</span>
        {description ? (
          <span className="mt-1 block text-xs font-normal text-[var(--muted)]">{description}</span>
        ) : null}
      </legend>
      {children}
    </fieldset>
  );
}

export function InstallationForm({ packages }: { packages: ServicePackage[] }) {
  const searchParams = useSearchParams();
  const preset = searchParams.get("package") ?? packages[0]?.id ?? "";
  const productSlug = searchParams.get("product") ?? "";
  const [errors, setErrors] = useState<string[]>([]);
  const [tracking, setTracking] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setErrors([]);
    const result = await submitInstallationRequest({
      packageId: String(form.get("packageId") ?? ""),
      fullName: String(form.get("fullName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      city: String(form.get("city") ?? ""),
      address: String(form.get("address") ?? ""),
      preferredDate: String(form.get("preferredDate") ?? ""),
      notes: String(form.get("notes") ?? ""),
      productSlug: String(form.get("productSlug") ?? "") || undefined,
    });
    setPending(false);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setTracking(result.request.id);
  }

  if (tracking) {
    return (
      <div className="soft-card overflow-hidden p-8 text-center sm:p-10">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
          <CheckCircle2 className="size-8" aria-hidden />
        </div>
        <SectionTitleChip
          eyebrow="Service Desk"
          title="درخواست نصب ثبت شد"
          as="h3"
          size="sm"
          className="mx-auto mt-5"
        />
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          کد پیگیری شما{" "}
          <span className="font-semibold text-foreground">{tracking}</span> است. همکاران خورشید برای
          هماهنگی زمان دقیق تماس می‌گیرند.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="soft-card relative overflow-hidden p-6 sm:p-8">
      <div className="gold-line absolute inset-x-0 top-0 opacity-60" aria-hidden />
      <div className="mb-6">
        <div className="flex justify-center">
          <SectionTitleChip eyebrow="Request form" title="فرم اعزام نصاب" as="h3" size="sm" />
        </div>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          فیلدهای ستاره‌دار الزامی‌اند. پاسخ معمولاً در همان روز کاری است.
        </p>
      </div>

      {productSlug ? (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-gold/25 bg-gold/8 px-4 py-3 text-sm">
          <Package className="mt-0.5 size-4 shrink-0 text-gold-deep dark:text-gold-soft" aria-hidden />
          <p className="leading-6 text-[var(--muted)]">
            درخواست نصب برای محصول{" "}
            <span className="font-medium text-foreground">{productSlug}</span> ثبت می‌شود.
          </p>
        </div>
      ) : null}

      {errors.length ? (
        <ul className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : null}

      <div className="space-y-8">
        <FormSection title="نوع خدمت" description="بستهٔ نصب متناسب با محصول خود را انتخاب کنید.">
          <div>
            <Label htmlFor="packageId">بسته نصب</Label>
            <SelectField
              id="packageId"
              name="packageId"
              label="بسته نصب"
              defaultValue={preset}
              required
              icon={Package}
              options={packages.map((item) => ({
                value: item.id,
                label: item.title,
                hint: `از ${formatPrice(item.priceFrom)} · ${item.duration}`,
              }))}
            />
          </div>
        </FormSection>

        <FormSection title="اطلاعات تماس">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="fullName">نام و نام خانوادگی</Label>
              <Input
                id="fullName"
                name="fullName"
                required
                autoComplete="name"
                placeholder="مثال: علی رضایی"
              />
            </div>
            <div>
              <Label htmlFor="phone">موبایل</Label>
              <Input
                id="phone"
                name="phone"
                required
                inputMode="tel"
                autoComplete="tel"
                placeholder="۰۹۱۲۰۰۰۰۰۰۰"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="زمان و محل مراجعه">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="city">شهر</Label>
              <SelectField
                id="city"
                name="city"
                label="شهر"
                defaultValue="کرج"
                required
                icon={MapPin}
                options={serviceCities.map((city) => ({ value: city, label: city }))}
              />
            </div>
            <div>
              <Label htmlFor="preferredDate">تاریخ پیشنهادی مراجعه</Label>
              <JalaliDatePicker
                id="preferredDate"
                name="preferredDate"
                required
                placeholder="انتخاب از تقویم شمسی"
              />
              <p className="mt-1.5 text-[11px] leading-5 text-[var(--muted)]">
                فقط از امروز به بعد؛ ساعت دقیق در تماس هماهنگ می‌شود.
              </p>
            </div>
          </div>
          <div>
            <Label htmlFor="address">آدرس دقیق</Label>
            <Textarea
              id="address"
              name="address"
              required
              placeholder="کرج، مشکین دشت، مجموعه خورشید — پلاک، واحد، نام مجتمع"
              className="min-h-24"
            />
          </div>
        </FormSection>

        <FormSection title="توضیحات تکمیلی" description="اختیاری — هر نکته‌ای که به نصاب کمک می‌کند.">
          {productSlug ? (
            <input type="hidden" name="productSlug" value={productSlug} />
          ) : (
            <div>
              <Label htmlFor="productSlug">محصول خریداری‌شده (اختیاری)</Label>
              <Input
                id="productSlug"
                name="productSlug"
                placeholder="مثال: شیر روشویی شودر مدل دایموند — یا لینک صفحهٔ محصول"
              />
            </div>
          )}
          <div>
            <Label htmlFor="notes">یادداشت برای نصاب</Label>
            <Textarea
              id="notes"
              name="notes"
              placeholder="طبقه و آسانسور، شیر قبلی برای تعویض، ابعاد سینک، مدل هود و فاصلهٔ کانال دودکش…"
            />
          </div>
        </FormSection>
      </div>

      <Button type="submit" className="mt-8 w-full" size="lg" disabled={pending}>
        {pending ? "در حال ثبت..." : "ارسال درخواست نصب"}
      </Button>
    </form>
  );
}