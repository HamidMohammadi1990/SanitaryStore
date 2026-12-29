import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { privatePageMetadata } from "@/lib/seo";

export const metadata = privatePageMetadata(
  "پنل مدیریت",
  "مدیریت نمایشی فروشگاه خورشید.",
  "/admin",
);

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}