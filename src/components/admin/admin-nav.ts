import type { LucideIcon } from "lucide-react";
import {
  FolderTree,
  Images,
  LayoutDashboard,
  Newspaper,
  Package,
  Settings,
  Store,
  UserRound,
  Warehouse,
} from "lucide-react";

export type AdminNavLeaf = {
  href: string;
  label: string;
  icon?: LucideIcon;
  exact?: boolean;
};

export type AdminNavGroup = {
  id: string;
  label: string;
  icon: LucideIcon;
  href?: string;
  exact?: boolean;
  children?: AdminNavLeaf[];
};

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    id: "dashboard",
    label: "داشبورد",
    icon: LayoutDashboard,
    href: "/admin",
    exact: true,
  },
  {
    id: "catalog",
    label: "کاتالوگ",
    icon: Package,
    children: [
      { href: "/admin/products", label: "همه محصولات", icon: Package, exact: true },
      { href: "/admin/products/inventory", label: "موجودی", icon: Warehouse },
      { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: FolderTree },
    ],
  },
  {
    id: "content",
    label: "محتوا",
    icon: Newspaper,
    children: [
      { href: "/admin/blog", label: "مطالب بلاگ", icon: Newspaper },
      { href: "/admin/stories", label: "استوری‌ها", icon: Images },
    ],
  },
  {
    id: "settings",
    label: "تنظیمات",
    icon: Settings,
    children: [
      { href: "/admin/settings", label: "فروشگاه", icon: Store, exact: true },
      { href: "/admin/settings/account", label: "حساب مدیر", icon: UserRound },
    ],
  },
];

export function adminLeafActive(pathname: string, item: AdminNavLeaf) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function adminGroupActive(pathname: string, group: AdminNavGroup) {
  if (group.href) {
    if (group.exact) return pathname === group.href;
    return pathname === group.href || pathname.startsWith(`${group.href}/`);
  }
  return (group.children ?? []).some((child) => adminLeafActive(pathname, child));
}

export const ADMIN_PAGE_META: Record<string, { title: string; hint: string }> = {
  "/admin": { title: "داشبورد", hint: "نمای کلی فروشگاه خورشید" },
  "/admin/products/inventory": { title: "موجودی", hint: "وضعیت انبار کاتالوگ نمایشی" },
  "/admin/products": { title: "محصولات", hint: "کاتالوگ نمایشی" },
  "/admin/categories": { title: "دسته‌بندی‌ها", hint: "ساختار فروشگاه" },
  "/admin/blog": { title: "بلاگ", hint: "مطالب مجله" },
  "/admin/stories": { title: "استوری‌ها", hint: "ویترین استوری" },
  "/admin/settings/account": { title: "حساب مدیر", hint: "اطلاعات ورود نمایشی" },
  "/admin/settings": { title: "تنظیمات فروشگاه", hint: "اطلاعات تماس و فروشگاه" },
};

export function adminPageMeta(pathname: string) {
  const keys = Object.keys(ADMIN_PAGE_META).sort((a, b) => b.length - a.length);
  const key = keys.find((item) => pathname === item || pathname.startsWith(`${item}/`));
  return ADMIN_PAGE_META[key ?? "/admin"] ?? { title: "مدیریت", hint: "" };
}
