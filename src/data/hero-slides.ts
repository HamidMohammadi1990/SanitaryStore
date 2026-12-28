import { catalogImage } from "@/lib/catalog-images";

export type HeroSlide = {
  id: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

export const heroSlides: HeroSlide[] = [
  {
    id: "showroom",
    image: catalogImage.hero,
    imageAlt: "شوروم خورشید",
    eyebrow: "Khorshid Showroom",
    title: "خورشید،",
    highlight: "درخشش خانه شما",
    description:
      "شیرآلات شودر، روشویی سپهر، هود و گاز داتیس و کن — با خدمات نصب تخصصی از مجموعه خورشید.",
    primary: { href: "/products", label: "ورود به فروشگاه" },
    secondary: { href: "/services", label: "درخواست نصب" },
  },
  {
    id: "bath",
    image: catalogImage.bathLux,
    imageAlt: "سرویس بهداشتی لوکس",
    eyebrow: "Bathroom Studio",
    title: "سرویس",
    highlight: "یک‌دست و ماندگار",
    description: "روشویی، شیرآلات و لوازم حمام با فینیش هماهنگ؛ از انتخاب تا نصب در یک مسیر.",
    primary: { href: "/categories/roshooi", label: "روشویی و سرویس" },
    secondary: { href: "/blog", label: "راهنمای انتخاب" },
  },
  {
    id: "kitchen",
    image: catalogImage.kitchen,
    imageAlt: "آشپزخانه مدرن",
    eyebrow: "Kitchen Line",
    title: "آشپزخانه",
    highlight: "توکار و حرفه‌ای",
    description: "هود، گاز رومیزی و فر داتیس و کن؛ مکش پایدار و ظاهر مینیمال برای فضای امروز.",
    primary: { href: "/categories/hood", label: "هود و آشپزخانه" },
    secondary: { href: "/brands", label: "برندها" },
  },
  {
    id: "faucet",
    image: catalogImage.faucet,
    imageAlt: "شیرآلات شودر",
    eyebrow: "Shouder Collection",
    title: "جزئیات",
    highlight: "که دیده می‌شود",
    description: "کارتریج سرامیکی، طراحی معاصر و تنوع رنگ — شیرآلاتی که سال‌ها در کنار شما می‌ماند.",
    primary: { href: "/brands/shouder", label: "محصولات شودر" },
    secondary: { href: "/products", label: "همه شیرآلات" },
  },
];