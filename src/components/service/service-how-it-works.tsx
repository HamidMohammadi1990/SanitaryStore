import { CalendarClock, ClipboardCheck, PhoneCall, Wrench } from "lucide-react";
import { cn } from "@/lib/cn";
import { SectionTitleChip } from "@/components/ui/section-title-chip";

const STEPS = [
  {
    title: "نوع خدمت و شهر را مشخص کنید",
    description:
      "از بین بسته‌های نصب (شیر، روشویی، سنگ توالت، هود و …) انتخاب کنید و شهر محل پروژه را وارد کنید.",
    icon: ClipboardCheck,
  },
  {
    title: "جزئیات محل و محصول",
    description:
      "آدرس دقیق، طبقه و تاریخ پیشنهادی را بنویسید. اگر از خورشید خریده‌اید، نام یا کد کالا را در توضیحات بگذارید.",
    icon: CalendarClock,
  },
  {
    title: "هماهنگی تلفنی",
    description:
      "همکاران مجموعه برای تأیید زمان و اعلام هزینهٔ نهایی (در صورت نیاز بازدید) با شما تماس می‌گیرند.",
    icon: PhoneCall,
  },
  {
    title: "اعزام نصاب و تحویل کار",
    description:
      "تکنسین با ابزار کامل مراجعه می‌کند؛ نشتی، تراز و استفادهٔ صحیح در محل تست و به شما آموزش داده می‌شود.",
    icon: Wrench,
  },
] as const;

const TRUST = [
  "نصاب آشنا به برند و مدل محصول خورشید",
  "گزارش وضعیت قبل و بعد از نصب",
  "پشتیبانی نشتی تا ۲۴ ساعت پس از اجرا",
] as const;

export function ServiceHowItWorks({ className }: { className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <SectionTitleChip
        eyebrow="How it works"
        title="چطور کار می‌کند؟"
        as="h2"
        className="[&_.section-title-chip__title--h2]:text-2xl sm:[&_.section-title-chip__title--h2]:text-3xl"
      />
      <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
        از ثبت فرم تا تحویل نصب، فرآیند شفاف است؛ نیازی به تماس‌های پراکنده یا نصاب متفرقه نیست.
      </p>

      <ol className="mt-8 space-y-0">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const last = index === STEPS.length - 1;
          return (
            <li key={step.title} className="relative flex gap-4">
              <div className="flex flex-col items-center pt-1">
                <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold-deep dark:text-gold-soft">
                  <Icon className="size-5" aria-hidden />
                  <span className="absolute -top-1.5 -start-1.5 grid size-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-gold-soft dark:bg-gold dark:text-ink">
                    {index + 1}
                  </span>
                </span>
                {!last ? (
                  <span
                    className="my-2 w-px flex-1 min-h-[2.5rem] bg-linear-to-b from-gold/40 to-gold/5"
                    aria-hidden
                  />
                ) : null}
              </div>
              <div className={cn("min-w-0 flex-1", !last && "pb-8")}>
                <h3 className="text-base font-semibold leading-snug">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <ul className="mt-6 space-y-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]/50 p-4 text-sm text-[var(--muted)]">
        {TRUST.map((line) => (
          <li key={line} className="flex gap-2.5 leading-6">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}