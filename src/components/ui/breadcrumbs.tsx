import Link from "next/link";
import { ChevronLeft, Home } from "lucide-react";
import { breadcrumbAbsoluteUrl, type BreadcrumbItem } from "@/lib/breadcrumbs";
import { cn } from "@/lib/cn";

function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const list = items.map((item, index) => {
    const url = item.href ? breadcrumbAbsoluteUrl(item.href) : undefined;
    return {
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(url ? { item: url } : {}),
    };
  });

  const json = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function Breadcrumbs({
  items,
  variant = "default",
  align = "start",
  className,
}: {
  items: BreadcrumbItem[];
  variant?: "default" | "on-dark";
  align?: "start" | "center";
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav
        aria-label="مسیر صفحه"
        className={cn(
          "breadcrumbs",
          variant === "on-dark" && "breadcrumbs--on-dark",
          align === "center" && "breadcrumbs--align-center",
          className,
        )}
      >
        <ol className="breadcrumbs__list">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const isHome = index === 0 && item.href === "/";

            return (
              <li key={`${item.label}-${index}`} className="breadcrumbs__segment">
                {index > 0 ? (
                  <ChevronLeft className="breadcrumbs__chevron" aria-hidden strokeWidth={2} />
                ) : null}
                {item.href && !isLast ? (
                  <Link href={item.href} className="breadcrumbs__link">
                    {isHome ? (
                      <span className="breadcrumbs__home">
                        <Home className="size-3.5 shrink-0" aria-hidden strokeWidth={2} />
                        <span>{item.label}</span>
                      </span>
                    ) : (
                      <span className="breadcrumbs__label">{item.label}</span>
                    )}
                  </Link>
                ) : (
                  <span className="breadcrumbs__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}