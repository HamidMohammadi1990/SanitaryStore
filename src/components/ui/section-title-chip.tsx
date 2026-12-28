import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

function isLatinLabel(text: string): boolean {
  return text.length > 0 && /^[\x00-\x7F0-9\s&'.-]+$/.test(text);
}

export function SectionTitleChip({
  eyebrow,
  title,
  as: Tag = "h2",
  variant = "default",
  size = "md",
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  variant?: "default" | "on-dark";
  size?: "sm" | "md" | "lg";
  align?: "start" | "center";
  className?: string;
}) {
  const latin = eyebrow ? isLatinLabel(eyebrow) : false;

  return (
    <div
      className={cn(
        "section-title-chip",
        size === "sm" && "section-title-chip--sm",
        size === "lg" && "section-title-chip--lg",
        variant === "on-dark" && "section-title-chip--on-dark",
        align === "center" ? "section-title-chip--center" : "section-title-chip--start",
        className,
      )}
    >
      <span className="section-title-chip__mark" aria-hidden />
      <div className="section-title-chip__content">
        {eyebrow && !latin ? (
          <span className="section-title-chip__eyebrow section-title-chip__eyebrow--fa">{eyebrow}</span>
        ) : null}
        <Tag className={cn("section-title-chip__title heading-display", `section-title-chip__title--${Tag}`)}>
          {title}
        </Tag>
        {eyebrow && latin ? (
          <span className="section-title-chip__eyebrow section-title-chip__eyebrow--latin">{eyebrow}</span>
        ) : null}
      </div>
    </div>
  );
}