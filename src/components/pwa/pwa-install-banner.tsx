"use client";

import { useEffect, useState } from "react";
import { Download, Share2, X } from "lucide-react";
import { KhorshidMark } from "@/components/brand/khorshid-mark";
import { isAuthPath } from "@/lib/auth-paths";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/constants";

const STORAGE_KEY = "khorshid-pwa-install-dismissed";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

function isIos() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !("MSStream" in window);
}

export function PwaInstallBanner() {
  const pathname = usePathname();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isAuthPath(pathname)) {
      setOpen(false);
      return;
    }
    if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    if (isStandalone()) return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
      setOpen(true);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);

    if (isIos()) {
      setIosHint(true);
      setOpen(true);
    }

    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, [pathname]);

  if (!open || isAuthPath(pathname)) return null;

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    dismiss();
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-[70] px-3 lg:bottom-6">
      <div className="pointer-events-auto mx-auto flex max-w-lg items-center gap-3 rounded-2xl border border-gold/25 bg-ink/95 px-3 py-2.5 text-ivory shadow-[0_16px_48px_-16px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
          <KhorshidMark className="size-7" />
        </div>
        <div className="min-w-0 flex-1 text-right">
          <p className="truncate text-sm font-medium">نصب اپلیکیشن {SITE.name}</p>
          {iosHint ? (
            <p className="mt-0.5 text-[11px] leading-5 text-ivory/65">
              از
              <Share2 className="mx-1 inline size-3 align-[-2px]" />
              سپس «Add to Home Screen» را بزنید
            </p>
          ) : (
            <p className="mt-0.5 text-[11px] text-ivory/65">دسترسی سریع مثل یک اپ واقعی</p>
          )}
        </div>
        {deferred ? (
          <button
            type="button"
            onClick={install}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-gold px-3 text-xs font-medium text-ink"
          >
            <Download className="size-3.5" />
            نصب
          </button>
        ) : null}
        <button
          type="button"
          onClick={dismiss}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-ivory/70 hover:bg-white/10"
          aria-label="بستن"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
