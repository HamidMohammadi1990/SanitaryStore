import { cn } from "@/lib/cn";
import { SectionTitleChip } from "@/components/ui/section-title-chip";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "w-full max-w-4xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
      <SectionTitleChip eyebrow={eyebrow} title={title} as="h2" size="md" align={align} />
      {description ? (
        <p
          className={cn(
            "mt-4 text-sm leading-7 text-[var(--muted)] sm:mt-5 sm:text-base",
            centered && "mx-auto max-w-xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}