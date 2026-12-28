import { MapPin } from "lucide-react";
import { AppImage } from "@/components/media/app-image";
import type { BlogAuthorProfile } from "@/data/blog-authors";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";

export function BlogAuthorCard({
  author,
  compact = false,
}: {
  author: BlogAuthorProfile;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="text-center">
        <AppImage
          src={author.avatar}
          alt={author.name}
          className="mx-auto size-[4.5rem] overflow-hidden rounded-full"
          sizes="72px"
        />
        <p className="mt-3 text-[11px] font-medium text-gold-deep dark:text-gold-soft">نویسنده</p>
        <h3 className="heading-display mt-1 text-[0.95rem] font-semibold leading-snug">{author.name}</h3>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{author.role}</p>
        {author.location ? (
          <p className="mt-2 inline-flex items-center justify-center gap-1 text-[11px] text-[var(--muted)]">
            <MapPin className="size-3.5" aria-hidden />
            {author.location}
          </p>
        ) : null}
        <p className="mt-3 text-xs leading-6 text-[var(--muted)]">{author.bio}</p>
        {author.specialties?.length ? (
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {author.specialties.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[10px] text-[var(--muted)]"
              >
                {item}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="soft-card flex gap-4 p-5 sm:p-6">
      <AppImage
        src={author.avatar}
        alt={author.name}
        className="size-16 shrink-0 overflow-hidden rounded-2xl sm:size-20"
        sizes="80px"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-gold-deep dark:text-gold-soft">نویسنده</p>
        <h3 className="heading-display mt-1 text-lg font-semibold sm:text-xl">{author.name}</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">{author.role}</p>
        {author.location ? (
          <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[var(--muted)]">
            <MapPin className="size-3.5" aria-hidden />
            {author.location}
          </p>
        ) : null}
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{author.bio}</p>
        {(author.experienceYears || author.articlesCount) ? (
          <p className="mt-3 text-xs text-[var(--muted)]">
            {author.experienceYears ? `${formatNumber(author.experienceYears)} سال تجربه` : null}
            {author.experienceYears && author.articlesCount ? " · " : null}
            {author.articlesCount ? `${formatNumber(author.articlesCount)} مطلب` : null}
          </p>
        ) : null}
        {author.specialties?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {author.specialties.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]"
              >
                {item}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
