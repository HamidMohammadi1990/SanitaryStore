import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function TelLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={`tel:${href}`} className={cn("underline-offset-4 hover:underline", className)}>
      {children}
    </a>
  );
}

export function MailLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={`mailto:${href}`} className={cn("underline-offset-4 hover:underline", className)}>
      {children}
    </a>
  );
}
