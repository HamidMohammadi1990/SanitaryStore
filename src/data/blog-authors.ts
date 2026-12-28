import { catalogImage as I } from "@/lib/catalog-images";

export interface BlogAuthorProfile {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  location?: string;
  experienceYears?: number;
  articlesCount?: number;
  specialties?: string[];
}

export const blogAuthors: Record<string, BlogAuthorProfile> = {
  "تیم تخصصی خورشید": {
    name: "تیم تخصصی خورشید",
    role: "تحریریه و مشاوره فنی",
    bio: "ترکیب تجربهٔ فروش و نصب شیرآلات و تجهیزات سرویس برای راهنماهای خرید قابل‌اتکا.",
    avatar: I.interior,
    location: "کرج، مشکین دشت",
    experienceYears: 12,
    articlesCount: 18,
    specialties: ["شیرآلات", "روشویی", "راهنمای خرید"],
  },
  "سارا نوری": {
    name: "سارا نوری",
    role: "طراح داخلی سرویس",
    bio: "تمرکز روی متریال، نور و چیدمان سرویس‌های کوچک و مستر در پروژه‌های مسکونی.",
    avatar: I.mirror,
    location: "تهران",
    experienceYears: 9,
    articlesCount: 7,
    specialties: ["روشویی", "سنگ", "نورپردازی"],
  },
  "مهندس رضا کریمی": {
    name: "مهندس رضا کریمی",
    role: "مهندس نصب آشپزخانه",
    bio: "۱۵ سال هماهنگی نصب گاز، هود و فر توکار با کابینت‌سازان در تهران و کرج.",
    avatar: I.kitchen,
    location: "کرج",
    experienceYears: 15,
    articlesCount: 11,
    specialties: ["هود", "گاز رومیزی", "فر توکار"],
  },
  "تیم نصب خورشید": {
    name: "تیم نصب خورشید",
    role: "سرپرستی اجرا و خدمات پس از فروش",
    bio: "ناظر نصب توکار، فلاش تانک و وال‌هنگ؛ همه مطالب این بخش از چک‌لیست‌های میدانی تیم است.",
    avatar: I.toilet,
    location: "کرج، مشکین دشت",
    experienceYears: 10,
    articlesCount: 9,
    specialties: ["فلاش تانک", "وال‌هنگ", "نصب توکار"],
  },
  "آیدا محمدی": {
    name: "آیدا محمدی",
    role: "مشاور فینیش و استایل",
    bio: "هماهنگی رنگ فلز، سنگ و کاشی برای ست‌های یکدست در برندهای ایرانی و اروپایی.",
    avatar: I.bathLux,
    location: "تهران",
    experienceYears: 8,
    articlesCount: 6,
    specialties: ["فینیش", "طراحی سرویس", "ست کردن یراق"],
  },
};

export function getBlogAuthor(name: string): BlogAuthorProfile {
  return (
    blogAuthors[name] ?? {
      name,
      role: "نویسنده مهمان",
      bio: "این مطلب با همکاری تیم خورشید تهیه شده است.",
      avatar: I.interior,
      location: "کرج",
      experienceYears: 5,
      articlesCount: 1,
      specialties: ["مجله خورشید"],
    }
  );
}
