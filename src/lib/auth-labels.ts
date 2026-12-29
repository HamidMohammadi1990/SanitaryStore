import type { AuthRole } from "@/store/auth.store";

export function authRoleLabel(role: AuthRole) {
  return role === "admin" ? "مدیر" : "مشتری";
}

export function profileInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "؟";
  if (parts.length === 1) return parts[0].slice(0, 1);
  return `${parts[0].slice(0, 1)}${parts[1].slice(0, 1)}`;
}