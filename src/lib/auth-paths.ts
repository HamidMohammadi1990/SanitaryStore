export function isAuthPath(pathname: string): boolean {
  return pathname === "/login" || pathname === "/register";
}
