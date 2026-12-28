export const SITE = {
  name: "خورشید",
  nameEn: "Khorshid",
  tagline: "درخشش خانه شما",
  description:
    "فروشگاه تخصصی شیرآلات، روشویی، لوازم بهداشتی و تجهیزات آشپزخانه با خدمات نصب حرفه‌ای",
  phone: "۰۹۱۲۰۴۴۹۶۴۸",
  phoneRaw: "09120449648",
  mobile: "۰۹۱۲۰۴۴۹۶۴۸",
  email: "info@khorshid.ir",
  address: "کرج، مشکین دشت، مجموعه خورشید",
  hours: "شنبه تا پنجشنبه ۹ تا ۲۰  |  جمعه ۱۰ تا ۱۶",
  instagram: "https://instagram.com/khorshid.store",
  whatsapp: "https://wa.me/989120449648",
  freeShippingFrom: 15_000_000,
  locale: "fa_IR",
  keywords: [
    "شیرآلات",
    "روشویی",
    "لوازم بهداشتی",
    "هود آشپزخانه",
    "گاز رومیزی",
    "فر توکار",
    "فلاش تانک",
    "شودر",
    "داتیس",
    "کن",
    "سپهر",
    "فروشگاه خورشید",
    "نصب شیرآلات کرج",
  ],
} as const;

export const NAV_LINKS = [
  { href: "/products", label: "فروشگاه" },
  { href: "/categories", label: "دسته‌بندی‌ها" },
  { href: "/brands", label: "برندها" },
  { href: "/services", label: "خدمات نصب" },
  { href: "/blog", label: "بلاگ" },
  { href: "/branches", label: "شعب" },
  { href: "/about", label: "درباره ما" },
] as const;

export const FINISH_LABELS: Record<string, string> = {
  chrome: "کروم",
  gold: "طلایی",
  "matte-black": "مشکی مات",
  brushed: "استیل خشدار",
  white: "سفید",
  stainless: "استیل",
};

export const SORT_OPTIONS = [
  { value: "newest", label: "جدیدترین" },
  { value: "popular", label: "پرفروش‌ترین" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "rating", label: "بالاترین امتیاز" },
] as const;
