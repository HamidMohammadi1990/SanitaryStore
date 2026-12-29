export function isAuthPath(pathname: string): boolean {
  return pathname === "/login" || pathname === "/register";
}

export function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}
