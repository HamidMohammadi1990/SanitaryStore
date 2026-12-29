"use client";

import type { ReactNode } from "react";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./header";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { PwaInstallBanner } from "@/components/pwa/pwa-install-banner";
import { isAdminPath, isAuthPath } from "@/lib/auth-paths";
import type { Category } from "@/models";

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
