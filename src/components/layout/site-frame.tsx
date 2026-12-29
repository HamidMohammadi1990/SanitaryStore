"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./header";
import { isAdminPath, isAuthPath } from "@/lib/auth-paths";
import type { Category } from "@/models";

const ScrollToTop = dynamic(
  () => import("@/components/ui/scroll-to-top").then((mod) => ({ default: mod.ScrollToTop })),
  { ssr: false },
);

const MobileTabBar = dynamic(
  () => import("@/components/layout/mobile-tab-bar").then((mod) => ({ default: mod.MobileTabBar })),
  { ssr: false },
);

const PwaInstallBanner = dynamic(
  () => import("@/components/pwa/pwa-install-banner").then((mod) => ({ default: mod.PwaInstallBanner })),
  { ssr: false },
);

export function SiteFrame({
  tree,
  footer,
  children,
}: {
  tree: (Category & { children: Category[] })[];
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (isAdminPath(pathname)) {
    return <>{children}</>;
  }

  return (
    <>
      <Header tree={tree} />
      <main className="flex-1">{children}</main>
      <Suspense fallback={footer}>
        <SiteRouteChrome footer={footer} />
      </Suspense>
      <ScrollToTop />
    </>
  );
}

function SiteRouteChrome({ footer }: { footer: ReactNode }) {
  const pathname = usePathname();

  if (isAuthPath(pathname)) return null;

  return (
    <>
      {footer}
      <div
        className="h-[calc(5.5rem+env(safe-area-inset-bottom))] shrink-0 lg:hidden"
        aria-hidden
      />
      <MobileTabBar />
      <PwaInstallBanner />
    </>
  );
}
