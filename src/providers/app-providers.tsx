"use client";

import type { ReactNode } from "react";
import { PwaRegister } from "@/components/pwa/pwa-register";
import { ThemeProvider } from "./theme-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <PwaRegister />
      {children}
    </ThemeProvider>
  );
}
