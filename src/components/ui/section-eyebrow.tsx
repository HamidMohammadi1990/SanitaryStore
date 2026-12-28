import { Children, isValidElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";

function eyebrowPlainText(children: ReactNode): string {
  const parts = Children.toArray(children);
  return parts
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child) && child.props.children) {
        return eyebrowPlainText(child.props.children);
      }
      return "";
    })
    .join("")
    .trim();
}

/** برچسب لاتین (Shop, Installation) — حروف کوچک و فاصلهٔ زیاد */
function isLatinEyebrow(text: string): boolean {
  return text.length > 0 && /^[\x00-\x7F0-9\s&'.-]+$/.test(text);
}

export function SectionEyebrow({
  children,
  variant = "default",
  size = "default",
  className,
}: {
  children: ReactNode;
  variant?: "default" | "on-dark";
  size?: "default" | "lg";
  className?: string;
}) {
  const plain = eyebrowPlainText(children);
  const latin = isLatinEyebrow(plain);

  return (
    <p
      className={cn(
        "section-eyebrow",
        size === "lg" && "section-eyebrow--lg",
        variant === "on-dark" && "section-eyebrow--on-dark",
        className,
      )}
    >
      <span className="section-eyebrow__mark" aria-hidden />
      <span
        className={cn(
          "section-eyebrow__text",
          latin ? "section-eyebrow__text--latin" : "section-eyebrow__text--fa",
        )}
      >
        {children}
      </span>
    </p>
  );
}