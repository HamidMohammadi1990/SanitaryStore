import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-ink shadow-[0_8px_28px_-6px_rgba(196,163,90,0.45)] hover:bg-gold-soft hover:shadow-[0_12px_32px_-8px_rgba(196,163,90,0.5)]",
  secondary:
    "bg-ink text-ivory hover:bg-ink-soft dark:bg-ivory dark:text-ink dark:hover:bg-gold-soft",
  ghost: "bg-transparent text-current hover:bg-black/5 dark:hover:bg-white/5",
  dark: "bg-ink text-gold-soft hover:bg-ink-soft",
  outline:
    "border border-current/20 bg-transparent hover:border-gold hover:text-gold-deep dark:hover:text-gold-soft",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-8 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}