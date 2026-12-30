"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Clock, MapPin, ParkingMeter, Phone, Ruler, UserRound } from "lucide-react";
import type { Branch } from "@/data/branches";
import { AppImage } from "@/components/media/app-image";
import { Container } from "@/components/ui/container";
import { BranchDetailModal } from "@/components/branches/branch-detail-modal";

const BranchesMap = dynamic(
  () => import("@/components/branches/branches-map").then((mod) => ({ default: mod.BranchesMap })),
  {
    ssr: false,
    loading: () => (
      <div
        className="skeleton-shimmer min-h-[min(22rem,55vh)] w-full rounded-[1.35rem] border border-[var(--line)] sm:min-h-[26rem]"
        aria-hidden
      />
    ),
  },
);

function BranchCard({
  branch,
  featured = false,
  onOpen,
}: {
  branch: Branch;
  featured?: boolean;
  onOpen: () => void;
}) {
  return (
    <article
      className={
        featured
          ? "overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-[1.15fr_0.85fr]"
          : "overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)]"
      }
    >
      <div className={featured ? "relative min-h-64 lg:min-h-full" : "relative aspect-[16/10]"}>
        <AppImage src={branch.image} alt={branch.name} className="absolute inset-0" sizes="(max-width: 1024px) 100vw, 50vw" />
        {branch.featured ? (
          <span className="absolute top-4 start-4 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-ink">
            شعبه مرکزی
          </span>
        ) : null}
      </div>
      <div className={featured ? "flex flex-col gap-4 p-6 sm:p-8" : "flex flex-col gap-3 p-5 sm:p-6"}>
        <p className="text-xs font-medium text-gold-deep dark:text-gold-soft">
          {branch.city} · {branch.area}
        </p>
        <h2 className={`heading-display font-semibold ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>
          {branch.name}
        </h2>
        <p className="text-sm leading-7 text-[var(--muted)]">{branch.address}</p>
        <ul className="grid gap-2 text-xs text-[var(--muted)] sm:grid-cols-2">
          <li className="inline-flex items-center gap-2">
            <Clock className="size-3.5 text-gold" aria-hidden />
            {branch.hours}
          </li>
          <li className="inline-flex items-center gap-2">
            <UserRound className="size-3.5 text-gold" aria-hidden />
            {branch.manager}
          </li>
          <li className="inline-flex items-center gap-2">
            <Ruler className="size-3.5 text-gold" aria-hidden />
            {branch.size} · از {branch.established}
          </li>
          <li className="inline-flex items-center gap-2">
            <ParkingMeter className="size-3.5 text-gold" aria-hidden />
            {branch.parking}
          </li>
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {branch.services.map((item) => (
            <span key={item} className="rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]">
              {item}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <a
            href={`tel:${branch.phoneRaw}`}
            className="inline-flex h-9 items-center gap-2 rounded-full bg-gold px-4 text-xs font-medium text-ink"
          >
            <Phone className="size-3.5" aria-hidden />
            {branch.phone}
          </a>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex h-9 cursor-pointer items-center rounded-full border border-[var(--line)] px-4 text-xs font-medium transition hover:border-gold"
          >
            جزئیات شعبه
          </button>
        </div>
      </div>
    </article>
  );
}

export function BranchesDirectory({ branches }: { branches: Branch[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const featured = branches.find((item) => item.featured) ?? branches[0];
  const rest = branches.filter((item) => item.id !== featured.id);
  const selected = branches.find((item) => item.slug === openSlug) ?? null;

  return (
    <Container className="space-y-8 py-10 sm:space-y-10 sm:py-14">
      <section className="space-y-3" aria-labelledby="branches-map-heading">
        <div>
          <h2 id="branches-map-heading" className="heading-display flex items-center gap-2 text-xl font-semibold sm:text-2xl">
            <MapPin className="size-5 text-gold" aria-hidden />
            نقشه شعب
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            روی مارکر فروشگاه بزنید تا جزئیات همان شعبه باز شود.
          </p>
        </div>
        <BranchesMap branches={branches} activeSlug={openSlug} onSelect={setOpenSlug} />
      </section>

      <BranchCard branch={featured} featured onOpen={() => setOpenSlug(featured.slug)} />
      <div className="grid gap-6 md:grid-cols-2">
        {rest.map((branch) => (
          <BranchCard key={branch.id} branch={branch} onOpen={() => setOpenSlug(branch.slug)} />
        ))}
      </div>
      {selected ? <BranchDetailModal branch={selected} onClose={() => setOpenSlug(null)} /> : null}
    </Container>
  );
}
