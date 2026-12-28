import type { Story } from "@/models/story";
import { catalogImage } from "@/lib/catalog-images";

export const STORIES: Story[] = [
  {
    id: "story-shower-chrome",
    title: "فینیش کروم کلاسیک",
    coverImage: catalogImage.faucet,
    authorName: "ویترین خورشید",
    publishedAt: "2025-12-26T10:00:00+03:30",
    baseLikeCount: 128,
    seedComments: [
      {
        id: "c1",
        authorName: "سارا",
        text: "فشار آب عالی بود روی این مدل.",
        createdAt: "2025-12-26T14:20:00+03:30",
      },
    ],
    slides: [
      {
        id: "s1",
        image: catalogImage.faucet,
        caption: "شیر روشویی شودر — ترکیب کروم براق با سنگ روشویی روشن",
        ctaLabel: "مشاهده شیرآلات",
        ctaHref: "/products",
      },
      {
        id: "s2",
        image: catalogImage.basin,
        caption: "روشویی کابینتی با عمق مناسب برای استفاده روزانه",
        ctaHref: "/categories",
        ctaLabel: "دسته روشویی",
      },
    ],
  },
  {
    id: "story-bath-suite",
    title: "ست سرویس مدرن",
    coverImage: catalogImage.bathMod,
    authorName: "تیم مشاوره",
    publishedAt: "2025-12-25T09:00:00+03:30",
    baseLikeCount: 96,
    seedComments: [],
    slides: [
      {
        id: "s1",
        image: catalogImage.bathMod,
        caption: "هماهنگی فلاش تانک توکار با کاشی بزرگ‌فرمت",
      },
      {
        id: "s2",
        image: catalogImage.shower,
        caption: "دوش حمام با شیر دیواری — نصب توسط تکنسین مجموعه",
        ctaLabel: "خدمات نصب",
        ctaHref: "/services",
      },
    ],
  },
  {
    id: "story-kitchen",
    title: "آشپزخانهٔ باز",
    coverImage: catalogImage.kitchen,
    authorName: "خورشید",
    publishedAt: "2025-12-24T11:30:00+03:30",
    baseLikeCount: 214,
    seedComments: [
      {
        id: "c1",
        authorName: "امیر",
        text: "هود و گاز داتیس همین ست تو شوروم بود.",
        createdAt: "2025-12-24T18:00:00+03:30",
      },
      {
        id: "c2",
        authorName: "ندا",
        text: "برای بازدید باید وقت بگیرم؟",
        createdAt: "2025-12-25T10:15:00+03:30",
      },
    ],
    slides: [
      {
        id: "s1",
        image: catalogImage.kitchen,
        caption: "هود مخفی و گاز رومیزی در یک خط — مناسب کانتر بتنی",
        ctaLabel: "تجهیزات آشپزخانه",
        ctaHref: "/categories",
      },
      {
        id: "s2",
        image: catalogImage.cooktop,
        caption: "شعلهٔ پایدار و تمیزکاری راحت روی شیشه",
      },
      {
        id: "s3",
        image: catalogImage.oven,
        caption: "فر توکار هم‌عرض با گاز برای ظاهر یک‌دست",
      },
    ],
  },
  {
    id: "story-showroom",
    title: "بازدید شوروم",
    coverImage: catalogImage.interior,
    authorName: "مجموعه مشکین دشت",
    publishedAt: "2025-12-23T08:00:00+03:30",
    baseLikeCount: 73,
    seedComments: [],
    slides: [
      {
        id: "s1",
        image: catalogImage.interior,
        caption: "مقایسهٔ فینیش طلایی و مشکی مات در یک بازدید",
        ctaLabel: "تماس با ما",
        ctaHref: "/contact",
      },
      {
        id: "s2",
        image: catalogImage.mirror,
        caption: "آینه و روشنایی برای سرویس مهمان",
      },
    ],
  },
  {
    id: "story-lux",
    title: "لبهٔ لوکس",
    coverImage: catalogImage.bathLux,
    authorName: "ویترین خورشید",
    publishedAt: "2025-12-22T16:00:00+03:30",
    baseLikeCount: 185,
    seedComments: [
      {
        id: "c1",
        authorName: "پریسا",
        text: "عکس واقعی شورومه؟ خیلی تمیز شده.",
        createdAt: "2025-12-22T20:40:00+03:30",
      },
    ],
    slides: [
      {
        id: "s1",
        image: catalogImage.bathLux,
        caption: "سنگ روشویی رومیزی با شیر بلند — مناسب سرویس مستر",
      },
      {
        id: "s2",
        image: catalogImage.toilet,
        caption: "سنگ توالت وال‌هنگ با فلاش خوش‌تیپ",
        ctaLabel: "فروشگاه",
        ctaHref: "/products",
      },
    ],
  },
  {
    id: "story-sink-steel",
    title: "سینک و شیر آشپزخانه",
    coverImage: catalogImage.sink,
    authorName: "ویترین خورشید",
    publishedAt: "2025-12-21T12:00:00+03:30",
    baseLikeCount: 61,
    seedComments: [
      {
        id: "c1",
        authorName: "رضا",
        text: "ژانواستیل با این شیر خیلی قشنگ شد.",
        createdAt: "2025-12-21T19:10:00+03:30",
      },
    ],
    slides: [
      {
        id: "s1",
        image: catalogImage.sink,
        caption: "سینک ظرفشویی توکار با شیر اسپری دوحالته",
        ctaLabel: "سینک و شیر",
        ctaHref: "/products",
      },
      {
        id: "s2",
        image: catalogImage.hero,
        caption: "هماهنگی فلز براق با صفحهٔ بتن پولیشی",
      },
    ],
  },
  {
    id: "story-offer-install",
    title: "نصب هم‌زمان تحویل",
    coverImage: catalogImage.shower,
    authorName: "خدمات خورشید",
    publishedAt: "2025-12-20T09:30:00+03:30",
    baseLikeCount: 142,
    seedComments: [],
    slides: [
      {
        id: "s1",
        image: catalogImage.shower,
        caption: "ثبت درخواست نصب بعد از خرید — زمان دلخواه شما در تقویم شمسی",
        ctaLabel: "فرم نصب",
        ctaHref: "/services",
      },
      {
        id: "s2",
        image: catalogImage.bathMod,
        caption: "نصاب ست‌شده با برند محصول؛ مناسب گارانتی و استاندارد کار",
        ctaLabel: "بسته‌های نصب",
        ctaHref: "/services",
      },
    ],
  },
];