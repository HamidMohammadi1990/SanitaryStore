import type { ProductReview } from "@/models/product";

const SHOUDER_DIAMOND: ProductReview[] = [
  {
    id: "r1",
    authorName: "مینا ر.",
    rating: 5,
    title: "فشار آب عالی",
    body: "روی روشویی سنگی نصب شد؛ جریان ملایم ولی پرفشار است و چکه نمی‌کند. بسته‌بندی هم سالم رسید.",
    createdAt: "2025-11-18T11:20:00+03:30",
    verifiedPurchase: true,
  },
  {
    id: "r2",
    authorName: "حمید ک.",
    rating: 5,
    title: "فینیش کروم دقیقاً مثل ویترین",
    body: "بعد از دو ماه استفاده روزانه هنوز خط و خش ظاهری نداره. دسته اهرمی نرم و دقیقه.",
    createdAt: "2025-10-02T16:45:00+03:30",
    verifiedPurchase: true,
  },
  {
    id: "r3",
    authorName: "الهام س.",
    rating: 4,
    title: "ظریف و جمع‌وجور",
    body: "برای سرویس مهمان خریدم. ارتفاع مناسب روشویی ۴۵ سانتی است. نصب توسط خورشید یک‌باره انجام شد.",
    createdAt: "2025-09-14T09:10:00+03:30",
    verifiedPurchase: true,
  },
  {
    id: "r4",
    authorName: "پوریا ن.",
    rating: 5,
    title: "ارزش خرید بالای ۴ میلیون",
    body: "نسبت به مدلهای وارداتی هم‌رده، قطعه‌ی اصلی و گارانتی ۵ ساله منطقیه. پیشنهاد می‌کنم.",
    createdAt: "2025-08-22T20:30:00+03:30",
  },
  {
    id: "r5",
    authorName: "سمیرا ج.",
    rating: 4,
    title: "صدا تقریباً بی‌صدا",
    body: "تنها نکته این بود که زمان تحویل دو روز طول کشید؛ خود محصول بی‌نقص بود.",
    createdAt: "2025-07-30T13:00:00+03:30",
    verifiedPurchase: true,
  },
  {
    id: "r6",
    authorName: "بهزاد م.",
    rating: 5,
    title: "هماهنگ با طلایی",
    body: "فینیش طلایی با آینه و سقف‌نور فضا رو یکدست کرد. از مشاوره شوروم راضی بودم.",
    createdAt: "2025-12-01T10:15:00+03:30",
    verifiedPurchase: true,
  },
];

const GENERIC: ProductReview[] = [
  {
    id: "g1",
    authorName: "کاربر خورشید",
    rating: 5,
    title: "کیفیت خوب",
    body: "بسته‌بندی محکم و ارسال به‌موقع. از خرید راضی هستم.",
    createdAt: "2025-11-01T12:00:00+03:30",
    verifiedPurchase: true,
  },
  {
    id: "g2",
    authorName: "نازنین",
    rating: 4,
    title: "مطابق توضیحات",
    body: "همان چیزی بود که در سایت دیده بودم. پیشنهاد می‌کنم قبل از خرید به شوروم سر بزنید.",
    createdAt: "2025-10-15T18:30:00+03:30",
  },
];

const BY_SLUG: Record<string, ProductReview[]> = {
  "shouder-diamond-basin": SHOUDER_DIAMOND,
};

export function getReviewsForProduct(slug: string): ProductReview[] {
  return BY_SLUG[slug] ?? GENERIC;
}