import Link from "next/link";
import { KhorshidMark } from "@/components/brand/khorshid-mark";
import { SITE } from "@/lib/constants";

import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "آفلاین",
  "اتصال اینترنت برقرار نیست؛ برای ادامه خرید از فروشگاه خورشید دوباره تلاش کنید.",
  "/offline",
);

export default function OfflinePage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-[1.35rem] bg-ink text-gold shadow-[0_16px_40px_-16px_rgba(22,19,16,0.45)]">
        <KhorshidMark className="size-12" />
      </div>
      <p className="mb-2 text-xs tracking-[0.2em] text-gold">KHORSHID</p>
      <h1 className="mb-3 text-2xl font-semibold text-ink dark:text-ivory">اتصال برقرار نیست</h1>
      <p className="mb-8 max-w-sm text-sm leading-7 text-muted">
        برای ادامه خرید از {SITE.name} به اینترنت نیاز دارید. بعد از وصل شدن دوباره تلاش کنید.
      </p>
      <Link
        href="/"
        className="inline-flex h-11 items-center justify-center rounded-full bg-gold px-6 text-sm font-medium text-ink"
      >
        تلاش مجدد
      </Link>
    </div>
  );
}
