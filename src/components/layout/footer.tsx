import type { ReactNode } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { Brand, Category } from "@/models";

const QUICK_LINKS = [
  { href: "/products", label: "فروشگاه" },
  { href: "/services", label: "خدمات نصب" },
  { href: "/blog", label: "بلاگ" },
  { href: "/branches", label: "شعب" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
] as const;

function FooterGroupTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="footer-group-title">
      <span className="footer-group-title__row">
        <span className="footer-group-title__mark" aria-hidden />
        {children}
      </span>
      <span className="footer-group-title__rule" aria-hidden />
    </h3>
  );
}

function FooterLinkGroup({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-5 text-center sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-start",
        className,
      )}
    >
      <FooterGroupTitle>{title}</FooterGroupTitle>
      {children}
    </section>
  );
}

function FooterNavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-8 items-center text-sm text-ivory/75 transition-colors hover:text-gold-soft"
    >
      {children}
    </Link>
  );
}

export function Footer({
  categories,
  brands,
}: {
  categories: Category[];
  brands: Brand[];
}) {
  const categoryLinks = categories.slice(0, 6);

  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-ink text-ivory pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="gold-line opacity-40" aria-hidden />
      <Container className="py-10 md:py-14 lg:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-start">
            <Logo variant="onDark" />
            <p className="mt-5 max-w-md text-sm leading-8 text-ivory/70 lg:max-w-[22rem]">
              {SITE.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-gold-soft md:text-sm">
              <Clock className="size-4 shrink-0" aria-hidden />
              {SITE.hours}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="اینستاگرام خورشید"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-ivory/80 transition hover:border-gold/45 hover:text-gold-soft"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="3.6" />
                  <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="واتساپ خورشید"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-ivory/80 transition hover:border-gold/45 hover:text-gold-soft"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d="M12.04 3.5A8.45 8.45 0 0 0 3.6 11.9c0 1.49.39 2.94 1.13 4.21L3.5 20.5l4.53-1.19a8.47 8.47 0 0 0 4.01 1.02h.01A8.45 8.45 0 0 0 20.5 12a8.45 8.45 0 0 0-8.46-8.5Zm4.86 12.05c-.21.59-1.23 1.13-1.72 1.2-.44.07-.99.1-1.6-.1-.37-.12-.84-.27-1.45-.53-2.55-1.1-4.21-3.67-4.34-3.84-.13-.17-1.06-1.41-1.06-2.69 0-1.27.67-1.9.9-2.16.24-.26.52-.32.7-.32h.5c.16 0 .37-.06.58.44.21.52.72 1.79.78 1.92.06.13.1.28.02.45-.08.17-.12.28-.24.43-.12.15-.25.33-.36.45-.12.12-.24.25-.1.49.13.24.6 1 .1.28 1.72 1.48 2.09 1.61 2.39 1.79.3.18.47.15.65-.09.17-.24.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.71.81 2 .95.29.15.48.22.55.34.07.13.07.74-.14 1.33Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-8 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
            <FooterLinkGroup title="دسترسی سریع">
              <ul className="flex flex-col items-center gap-2.5 sm:items-start sm:gap-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterNavLink href={link.href}>{link.label}</FooterNavLink>
                  </li>
                ))}
              </ul>
            </FooterLinkGroup>

            <FooterLinkGroup title="دسته‌بندی‌ها">
              <ul className="flex flex-col items-center gap-2.5 sm:items-start sm:gap-2.5">
                {categoryLinks.map((category) => (
                  <li key={category.id}>
                    <FooterNavLink href={`/categories/${category.slug}`}>{category.name}</FooterNavLink>
                  </li>
                ))}
                <li>
                  <FooterNavLink href="/categories">همه دسته‌ها</FooterNavLink>
                </li>
              </ul>
            </FooterLinkGroup>

            <FooterLinkGroup title="برندها" className="col-span-2 sm:col-span-1">
              <ul className="flex flex-wrap justify-center gap-2 sm:flex-col sm:items-start sm:justify-start sm:gap-2.5">
                {brands.slice(0, 5).map((brand) => (
                  <li key={brand.id}>
                    <Link
                      href={`/brands/${brand.slug}`}
                      className="inline-flex min-h-8 items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-ivory/80 transition hover:border-gold/40 hover:text-gold-soft sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:text-ivory/75"
                    >
                      {brand.name}
                    </Link>
                  </li>
                ))}
                <li className="hidden sm:block">
                  <FooterNavLink href="/brands">همه برندها</FooterNavLink>
                </li>
              </ul>
            </FooterLinkGroup>

            <section className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center sm:col-span-1 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-start">
              <FooterGroupTitle>تماس با ما</FooterGroupTitle>
              <ul className="space-y-3.5 text-sm text-ivory/80">
                <li className="flex items-start justify-center gap-3 sm:justify-start">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-white/5 text-gold-soft">
                    <MapPin className="size-4" aria-hidden />
                  </span>
                  <span className="max-w-[16rem] pt-1 leading-6">{SITE.address}</span>
                </li>
                <li className="flex justify-center sm:justify-start">
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="inline-flex items-center gap-3 transition hover:text-gold-soft"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/5 text-gold-soft">
                      <Phone className="size-4" aria-hidden />
                    </span>
                    {SITE.phone}
                  </a>
                </li>
                <li className="flex justify-center sm:justify-start">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-3 transition hover:text-gold-soft"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/5 text-gold-soft">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-4 text-[11px] text-ivory/50 md:py-5 md:text-xs lg:flex-row">
          <p>© ۱۴۰۴ فروشگاه خورشید. تمامی حقوق محفوظ است.</p>
          <p className="hidden lg:block">{SITE.address}</p>
        </Container>
      </div>
    </footer>
  );
}
