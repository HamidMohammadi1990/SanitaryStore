import Link from "next/link";
import type { Brand } from "@/models";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BrandCard } from "@/components/brand/brand-card";

export function BrandStrip({ brands }: { brands: Brand[] }) {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface-2)]/50 py-16">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="برندها"
            title="همکاران تجاری خورشید"
            description="شودر، داتیس، کن، سپهر و برندهای مکمل با گارانتی رسمی."
          />
          <Link
            href="/brands"
            className="hidden text-sm font-medium text-gold-deep underline-offset-4 hover:underline sm:block"
          >
            همه برندها
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} variant="compact" />
          ))}
        </div>
      </Container>
    </section>
  );
}