"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const PwaRegister = dynamic(
  () => import("@/components/pwa/pwa-register").then((mod) => ({ default: mod.PwaRegister })),
  { ssr: false },
);

export function DeferredPwaRegister() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const run = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(run, 1500);
    return () => globalThis.clearTimeout(timer);
  }, []);

  return ready ? <PwaRegister /> : null;
}