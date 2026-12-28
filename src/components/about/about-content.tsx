import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  Mail,
  MapPin,
  Package,
  Phone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { AppImage } from "@/components/media/app-image";
import { catalogImage } from "@/lib/catalog-images";
import { SITE, NAV_LINKS } from "@/lib/constants";

const STATS = [
  { value: "۴+", label: "برند منتخب با گارانتی رسمی" },
  { value: "۲", label: "مجموعهٔ سرویس و آشپزخانه" },
  { value: "۸+", label: "گروه محصول برای انتخاب سریع" },
  { value: "۱", label: "شوروم در مشکین دشت" },
] as const;

const PILLARS = [
  {
    icon: Sparkles,
    title: "انتخاب درست، نه شلوغی ویترین",
    text: "ترکیب شیر، روشویی، هود و گاز را طوری پیشنهاد می‌دهیم که فینیش، ابعاد و فشار آب با هم بخواند.",
  },
  {
    icon: Wrench,
    title: "نصب در همان مسیر خرید",
    text: "درخواست نصب را همان‌جا ثبت می‌کنید؛ نصاب متناسب با نوع کار اعزام می‌شود تا گارانتی برند حفظ شود.",
  },
  {
    icon: BadgeCheck,
    title: "شفافیت قبل از اعزام",
    text: "زمان تقریبی، شرایط محل و هزینهٔ نهایی (در صورت نیاز بازدید) قبل از مراجعه هماهنگ می‌شود.",
  },
] as const;

const STEPS = [
  {
    step: "۱",
    title: "مشاوره و انتخاب",
    text: "به‌صورت حضوری در شوروم یا آنلاین؛ با تمرکز روی ابعاد، فینیش و بودجه.",
  },
  {
    step: "۲",
    title: "خرید و آماده‌سازی",
    text: "ثبت سفارش، بسته‌بندی ایمن برای شیر و سرامیک، و هماهنگی ارسال.",
  },
  {
    step: "۳",
    title: "نصب و تحویل",
    text: "اعزام نصاب مجموعه در زمان توافق‌شده و چک نهایی نشتی و عملکرد.",
  },
] as const;

const QUICK_LINKS = NAV_LINKS.filter((l) =>
  ["/products", "/categories", "/services", "/contact"].includes(l.href),
);

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-2xl font-semibold tracking-tight text-gold-deep dark:text-gold-soft sm:text-3xl">
        {value}
      </p>
      <p className="mt-1.5 text-xs leading-6 text-[var(--muted)] sm:text-sm">{label}</p>
    </div>
  );
}

export function AboutContent() {
  return (
    <>
      <section className="relative z-10 -mt-8 px-4 sm:-mt-10 sm:px-6 lg:px-8">
        <Container className="soft-card grid gap-8 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {STATS.map((item) => (
            <StatCard key={item.label} value={item.value} label={item.label} />
          ))}
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative overflow-hidden rounded-[var(--radius-card)]">
              <AppImage
                src={catalogImage.bathLux}
                alt="ویترین شوروم خورشید"
                className="min-h-[16rem] sm:min-h-[20rem]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-5 text-ivory sm:p-6">
                <p className="text-sm font-semibold">شوروم خورشید</p>
                <p className="mt-1 text-xs leading-6 text-ivory/85">
                  مقایسهٔ فینیش شیر، روشویی و تجهیزات آشپزخانه در یک بازدید
                </p>
              </div>
            </div>
            <div>
              <SectionHeading
                align="start"
                eyebrow="Our story"
                title="خورشید از کجا شروع شد؟"
                description="فروشگاهی برای کسانی که می‌خواهند سرویس و آشپزخانه را یک‌دست و با برند معتبر تکمیل کنند — نه جمع‌کردن قطعات ناهماهنگ از چند جا."
                className="max-w-none"
              />
              <div className="mt-6 space-y-4 text-sm leading-8 text-[var(--muted)] sm:text-base">
                <p>
                  از شیر روشویی شودر تا روشویی سپهر و ست هود و گاز داتیس یا کن، مسیر انتخاب را کوتاه کرده‌ایم.
                  مشتری می‌داند کدام ترکیب برای خانهٔ او منطقی است و بعد از خرید همان مسیر برای نصب ادامه پیدا می‌کند.
                </p>
                <p>
                  نسخهٔ فعلی سایت یک نمایشگاه تعاملی از محصولات و خدمات است؛ تماس و سفارش از طریق شمارهٔ مجموعه و
                  بازدید حضوری پاسخ داده می‌شود.
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {[
                  "هماهنگی فینیش کروم، طلایی و مشکی مات در یک پروژه",
                  "راهنمای ابعاد روشویی و فلاش برای نقشهٔ معماری",
                  "خدمات نصب برای حفظ گارانتی و استاندارد کار",
                ].map((line) => (
                  <li key={line} className="flex gap-2.5 text-sm leading-7">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Why Khorshid"
            title="چرا مشتری‌ها سراغ خورشید می‌آیند؟"
            description="سه اصل که در مشاوره، فروش و نصب تکرار می‌شود."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="soft-card soft-card-lift p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="مسیر خرید تا نصب"
            description="از اولین تماس تا تحویل نهایی، گام‌ها شفاف است."
          />
          <ol className="mt-10 grid list-none gap-6 p-0 lg:grid-cols-3">
            {STEPS.map((item) => (
              <li key={item.step} className="soft-card p-6">
                <span className="font-display text-4xl font-semibold text-gold/35">{item.step}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-[var(--surface-2)]/40 py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
            <div className="grid gap-4 sm:grid-cols-2">
              <AppImage
                src={catalogImage.kitchen}
                alt="تجهیزات آشپزخانه"
                className="min-h-44 rounded-[var(--radius-card)] sm:min-h-52"
                sizes="(max-width: 640px) 100vw, 25vw"
              />
              <AppImage
                src={catalogImage.faucet}
                alt="شیرآلات"
                className="min-h-44 rounded-[var(--radius-card)] sm:min-h-52"
                sizes="(max-width: 640px) 100vw, 25vw"
              />
            </div>
            <div className="soft-card flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3 text-gold-deep dark:text-gold-soft">
                <Users className="size-5" strokeWidth={1.75} aria-hidden />
                <p className="text-sm font-semibold">تیم مشاوره و پشتیبانی</p>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold">همراه انتخاب شما هستیم</h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                اگر بین دو مدل روشویی یا دو فینیش شیر مردد هستید، یا برای بازسازی کامل سرویس برنامه دارید، با ما تماس
                بگیرید. نمونه‌ها در شوروم آمادهٔ مقایسه است.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-medium transition hover:border-gold/40 hover:text-gold-deep dark:hover:text-gold-soft"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-14 sm:pb-16">
        <Container>
          <div className="soft-card relative overflow-hidden">
            <AppImage
              src={catalogImage.interior}
              alt="بازدید از شوروم خورشید در مشکین دشت کرج"
              className="absolute inset-0"
              sizes="100vw"
            />
            <div className="hero-scrim absolute inset-0" aria-hidden />
            <div className="relative grid gap-8 p-6 text-ivory sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:p-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">Visit us</p>
                <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">بازدید از شوروم</h2>
                <p className="mt-3 max-w-lg text-sm leading-7 text-ivory/88">
                  قبل از خرید نهایی، فینیش و اندازه را در فضای واقعی ببینید. برای هماهنگی بازدید یا مشاوره تلفنی با
                  مجموعه تماس بگیرید.
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden />
                    <span>{SITE.address}</span>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden />
                    <span>{SITE.hours}</span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden />
                    <a href={`tel:${SITE.phoneRaw}`} className="font-semibold hover:text-gold-soft">
                      {SITE.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden />
                    <a href={`mailto:${SITE.email}`} className="hover:text-gold-soft">
                      {SITE.email}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/contact" className="block flex-1">
                  <Button size="lg" className="w-full">
                    تماس و پیام
                  </Button>
                </Link>
                <Link href="/products" className="block flex-1">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-ivory/35 bg-ivory/10 text-ivory hover:bg-ivory/20"
                  >
                    <Package className="size-4" aria-hidden />
                    مشاهده فروشگاه
                  </Button>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 py-2 text-sm text-ivory/90 transition hover:text-gold-soft"
                >
                  خدمات نصب
                  <ArrowLeft className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}