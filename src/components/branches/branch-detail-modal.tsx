"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Clock, MapPin, ParkingMeter, Phone, Ruler, UserRound, X } from "lucide-react";
import type { Branch } from "@/data/branches";
import { AppImage } from "@/components/media/app-image";

const BranchDetailMap = dynamic(
  () =>
    import("@/components/branches/branch-detail-map").then((mod) => ({
      default: mod.BranchDetailMap,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="skeleton-shimmer h-40 w-full lg:h-44" aria-hidden />
    ),
  },
);

export function BranchDetailModal({
  branch,
  onClose,
}: {
  branch: Branch;
  onClose: () => void;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const gallery = branch.images.length ? branch.images : [branch.image];
  const [index, setIndex] = useState(0);
  const multi = gallery.length > 1;

  function go(delta: number) {
    setIndex((i) => (i + delta + gallery.length) % gallery.length);
  }

  const facts: { icon: typeof Clock; label: string; value: string; href?: string }[] = [
    { icon: Clock, label: "ساعت کاری", value: branch.hours },
    { icon: Phone, label: "تماس", value: branch.phone, href: `tel:${branch.phoneRaw}` },
    { icon: UserRound, label: "مسئول شعبه", value: branch.manager },
    { icon: Ruler, label: "مساحت", value: `${branch.size} · تأسیس ${branch.established}` },
    { icon: ParkingMeter, label: "پارکینگ", value: branch.parking },
    { icon: MapPin, label: "منطقه", value: `${branch.city}، ${branch.area}` },
  ];

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center lg:items-center lg:p-8">
      <button type="button" className="absolute inset-0 bg-ink/70 backdrop-blur-sm" aria-label="بستن" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="branch-modal-title"
        className="relative z-10 flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-[var(--surface)] shadow-[var(--shadow-hover)] lg:max-h-[min(88dvh,44rem)] lg:rounded-3xl lg:flex-row"
      >
        <div className="relative h-52 shrink-0 lg:h-auto lg:w-[46%]">
          <AppImage src={gallery[index]} alt={branch.name} className="absolute inset-0" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-ink/10 to-transparent lg:bg-linear-to-l" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 end-3 z-10 grid size-9 place-items-center rounded-full bg-black/40 text-ivory backdrop-blur-sm"
            aria-label="بستن"
          >
            <X className="size-4" />
          </button>
          {multi ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute top-1/2 start-3 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-ivory backdrop-blur-sm lg:size-10"
                aria-label="تصویر بعدی"
              >
                <ChevronRight className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute top-1/2 end-3 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-ivory backdrop-blur-sm lg:size-10"
                aria-label="تصویر قبلی"
              >
                <ChevronLeft className="size-4" />
              </button>
              <div className="absolute bottom-4 inset-x-0 z-10 flex justify-center gap-1.5 lg:bottom-5">
                {gallery.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/50"}`}
                    aria-label={`تصویر ${i + 1}`}
                  />
                ))}
              </div>
            </>
          ) : null}
          <div className="absolute inset-x-0 bottom-0 p-5 text-ivory lg:hidden">
            <p className="text-xs text-gold-soft">
              {branch.city} · {branch.area}
            </p>
            <h2 id="branch-modal-title" className="heading-display mt-1 text-xl font-semibold">
              {branch.name}
            </h2>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="hidden border-b border-[var(--line)] px-7 pt-6 pb-4 lg:block">
            <p className="text-xs font-medium text-gold-deep dark:text-gold-soft">
              {branch.city} · {branch.area}
            </p>
            <h2 className="heading-display mt-1 text-2xl font-semibold">{branch.name}</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{branch.address}</p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5 lg:px-7 lg:py-5">
            <p className="text-sm leading-7 text-[var(--muted)] lg:hidden">{branch.address}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:mt-0">
              {facts.map((item) => (
                <div key={item.label} className="rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]/50 px-3.5 py-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
                    <item.icon className="size-3.5 text-gold" aria-hidden />
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-6">
                    {item.href ? (
                      <a href={item.href} className="hover:text-gold-deep dark:hover:text-gold-soft">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </p>
                </div>
              ))}
            </div>
            <h3 className="mt-5 text-sm font-semibold">امکانات شعبه</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-7 text-[var(--muted)]">
              {branch.highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {branch.services.map((item) => (
                <span key={item} className="rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--line)]">
              <BranchDetailMap key={branch.slug} branch={branch} />
            </div>
          </div>

          <div className="flex gap-2 border-t border-[var(--line)] p-4 lg:px-7 lg:py-4">
            <a
              href={`tel:${branch.phoneRaw}`}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-gold text-sm font-medium text-ink"
            >
              <Phone className="size-4" aria-hidden />
              تماس با شعبه
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-[var(--line)] text-sm font-medium lg:max-w-36"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
