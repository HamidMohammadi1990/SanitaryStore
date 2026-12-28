import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { catalogImage } from "@/lib/catalog-images";
import type { BlogPost, Brand, Category, Product } from "@/models";
import { brands } from "@/data/brands";

const FALLBACK_ORIGIN = "https://khorshid.ir";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_ORIGIN?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  FALLBACK_ORIGIN
).replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = catalogImage.hero;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteImage(src?: string | null): string {
  if (!src) return absoluteUrl(DEFAULT_OG_IMAGE);
  return absoluteUrl(src);
}

export type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  /** بدون قالب عنوان ریشه — برای صفحهٔ اصلی */
  absoluteTitle?: boolean;
};

export function pageMetadata(input: PageSeoInput): Metadata {
  const url = absoluteUrl(input.path);
  const image = absoluteImage(input.image);
  const imageAlt = input.imageAlt ?? input.title;
  const keywords = [...new Set([...(input.keywords ?? []), ...SITE.keywords])];
  const title = input.absoluteTitle
    ? { absolute: input.title }
    : input.title;

  const robots = input.noIndex
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      };

  return {
    title,
    description: input.description,
    keywords,
    authors: (input.authors ?? [SITE.name]).map((name) => ({ name })),
    creator: SITE.name,
    publisher: SITE.name,
    alternates: { canonical: url, languages: { "fa-IR": url } },
    robots,
    openGraph: {
      type: input.type ?? "website",
      locale: SITE.locale,
      url,
      siteName: SITE.name,
      title: input.title,
      description: input.description,
      images: [{ url: image, alt: imageAlt, width: 1200, height: 800 }],
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

export function privatePageMetadata(
  title: string,
  description: string,
  path: string,
  image?: string,
): Metadata {
  return pageMetadata({ title, description, path, image, noIndex: true });
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "HomeGoodsStore"],
    name: SITE.name,
    alternateName: SITE.nameEn,
    url: SITE_URL,
    logo: absoluteUrl("/icons/icon-512.png"),
    image: absoluteImage(DEFAULT_OG_IMAGE),
    description: SITE.description,
    email: SITE.email,
    telephone: `+98${SITE.phoneRaw.replace(/^0/, "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressLocality: "کرج",
      addressRegion: "البرز",
      addressCountry: "IR",
    },
    sameAs: [SITE.instagram, SITE.whatsapp],
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "10:00",
        closes: "16:00",
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE_URL,
    inLanguage: "fa-IR",
    description: SITE.description,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function productJsonLd(product: Product, category?: Category) {
  const brand = brands.find((item) => item.id === product.brandId);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: product.images.map((src) => absoluteImage(src)),
    sku: product.id,
    url: absoluteUrl(`/order/${product.slug}`),
    brand: brand
      ? { "@type": "Brand", name: brand.name, alternateName: brand.nameEn }
      : undefined,
    category: category?.name,
    material: product.origin,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/order/${product.slug}`),
      priceCurrency: "IRR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    },
    aggregateRating:
      product.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
  };
}

export function articleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: absoluteImage(post.cover),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icons/icon-512.png") },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    inLanguage: "fa-IR",
    keywords: post.tags.join("، "),
    articleSection: post.category,
  };
}

export function collectionJsonLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE_URL },
  };
}

export function brandJsonLd(brand: Brand) {
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brand.name,
    alternateName: brand.nameEn,
    description: brand.description,
    url: absoluteUrl(`/brands/${brand.slug}`),
    image: absoluteImage(brand.image),
  };
}
