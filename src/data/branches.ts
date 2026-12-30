import { catalogImage as I } from "@/lib/catalog-images";

export interface Branch {
  id: string;
  slug: string;
  name: string;
  city: string;
  area: string;
  address: string;
  phone: string;
  phoneRaw: string;
  hours: string;
  manager: string;
  established: string;
  size: string;
  parking: string;
  image: string;
  images: string[];
  mapEmbed: string;
  /** مختصات برای نقشه Leaflet */
  lat: number;
  lng: number;
  highlights: string[];
  services: string[];
  featured?: boolean;
}

export const branches: Branch[] = [
  {
    id: "meshkin-dasht",
    slug: "meshkin-dasht",
    name: "شعبه مشکین‌دشت",
    city: "کرج",
    area: "مشکین‌دشت",
    address: "کرج، مشکین‌دشت، مجموعه خورشید",
    phone: "۰۹۱۲۰۴۴۹۶۴۸",
    phoneRaw: "09120449648",
    hours: "شنبه تا پنجشنبه ۹ تا ۲۰ · جمعه ۱۰ تا ۱۶",
    manager: "مهندس رضا کریمی",
    established: "۱۳۹۴",
    size: "۴۲۰ متر شوروم",
    parking: "پارکینگ اختصاصی ۲۰ خودرو",
    image: I.interior,
    images: [I.interior, I.faucet, I.basin, I.bathLux],
    mapEmbed:
      "https://maps.google.com/maps?q=%DA%A9%D8%B1%D8%AC%20%D9%85%D8%B4%DA%A9%DB%8C%D9%86%20%D8%AF%D8%B4%D8%AA&t=&z=14&ie=UTF8&iwloc=&output=embed",
    lat: 35.7482,
    lng: 50.9518,
    highlights: ["شوروم اصلی شیرآلات و سرویس", "اتاق نمونه سرویس مستر", "مشاوره ابعاد روشویی در محل"],
    services: ["فروش حضوری", "نصب تخصصی", "گارانتی رسمی"],
    featured: true,
  },
  {
    id: "mohammad-shahr",
    slug: "mohammad-shahr",
    name: "شعبه محمدشهر",
    city: "کرج",
    area: "محمدشهر",
    address: "کرج، محمدشهر، بلوار امام خمینی",
    phone: "۰۲۶۳۵۲۱۴۴۲۰",
    phoneRaw: "02635214420",
    hours: "شنبه تا پنجشنبه ۹ تا ۲۰ · جمعه ۱۰ تا ۱۶",
    manager: "آیدا محمدی",
    established: "۱۳۹۹",
    size: "۱۸۰ متر شوروم",
    parking: "پارکینگ مقابل شوروم",
    image: I.kitchen,
    images: [I.kitchen, I.cooktop, I.oven, I.sink],
    mapEmbed:
      "https://maps.google.com/maps?q=%DA%A9%D8%B1%D8%AC%20%D9%85%D8%AD%D9%85%D8%AF%D8%B4%D9%87%D8%B1&t=&z=14&ie=UTF8&iwloc=&output=embed",
    lat: 35.7345,
    lng: 50.9062,
    highlights: ["تجهیزات آشپزخانه و هود", "گاز رومیزی و سینک", "تحویل سریع غرب کرج"],
    services: ["فروش حضوری", "نصب گاز و هود", "مشاوره کابینت"],
  },
  {
    id: "gohardasht",
    slug: "gohardasht",
    name: "شعبه گوهردشت",
    city: "کرج",
    area: "گوهردشت",
    address: "کرج، گوهردشت، بلوار مطهری، نبش خیابان سیزدهم",
    phone: "۰۲۶۳۴۴۲۱۸۰۹",
    phoneRaw: "02634421809",
    hours: "شنبه تا پنجشنبه ۱۰ تا ۲۱ · جمعه ۱۱ تا ۱۷",
    manager: "سارا نوری",
    established: "۱۳۹۸",
    size: "۲۱۰ متر شوروم",
    parking: "پارکینگ عمومی مجاور",
    image: I.bathLux,
    images: [I.bathLux, I.mirror, I.shower, I.bathMod],
    mapEmbed:
      "https://maps.google.com/maps?q=%DA%A9%D8%B1%D8%AC%20%DA%AF%D9%88%D9%87%D8%B1%D8%AF%D8%B4%D8%AA&t=&z=14&ie=UTF8&iwloc=&output=embed",
    lat: 35.8312,
    lng: 50.9915,
    highlights: ["فینیش طلایی و مشکی", "کابینت روشویی آماده", "هماهنگی با طراح داخلی"],
    services: ["فروش حضوری", "مشاوره طراحی", "تحویل همان‌روز کرج"],
  },
];
