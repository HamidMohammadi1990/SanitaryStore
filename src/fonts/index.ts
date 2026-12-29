import localFont from "next/font/local";

/** یک فایل متغیر به‌جای ۴ فایل جدا → زنجیرهٔ critical کوتاه‌تر در Lighthouse */
export const vazirmatn = localFont({
  src: "./vazirmatn/Vazirmatn-Variable.woff2",
  weight: "100 900",
  variable: "--font-vazirmatn",
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
});