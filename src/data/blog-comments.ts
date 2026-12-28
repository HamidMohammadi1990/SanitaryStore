import type { BlogComment } from "@/models";

export const blogCommentsBySlug: Record<string, BlogComment[]> = {
  "concealed-flush-tank": [
    {
      id: "c1",
      author: "نگین احمدی",
      body: "دی سال پیش توکار زدیم؛ دسترسی سرویس از جلو واقعاً راحت بود. فقط حتماً از نصاب بخواهید قبل از کاشی عکس بگیرد.",
      createdAt: "2026-10-02",
      helpful: 8,
    },
    {
      id: "c2",
      author: "علیرضا مرادی",
      body: "دیوار باربر داشتیم، مجبور شدیم روکار باریک بگیریم. مقاله دربارهٔ بررسی قبل از ارسال نصاب دقیق بود.",
      createdAt: "2026-09-14",
      helpful: 5,
    },
    {
      id: "c3",
      author: "مانی رستمی",
      body: "سؤال: کلید دو حجم روی مصرف آب در آپارتمان ۵ واحدی معنی‌دار بود یا بیشتر تبلیغاتی است؟",
      createdAt: "2026-08-22",
      helpful: 2,
    },
    {
      id: "c4",
      author: "تیم خورشید",
      body: "مانی جان، در ساختمان چند واحده با فلوس زیاد معمولاً ۱۵ تا ۲۵٪ کاهش مصرف دیده می‌شود؛ بستگی به عادت استفاده هم دارد.",
      createdAt: "2026-08-23",
      helpful: 11,
    },
  ],
  "how-to-choose-basin-faucet": [
    {
      id: "c5",
      author: "پریسا کیانی",
      body: "ارتفاع شیر برای روشویی کاسه‌ای را گفته بودید — دقیقاً همان اشتباهی بود که ما کردیم!",
      createdAt: "2026-11-20",
      helpful: 6,
    },
  ],
};

export function getBlogComments(slug: string): BlogComment[] {
  return blogCommentsBySlug[slug] ?? [];
}