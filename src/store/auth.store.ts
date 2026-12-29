"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isDemoAccountPhone, verifyDemoLogin } from "@/lib/demo-auth";
import { normalizeMobile } from "@/lib/phone";

export type AuthRole = "user" | "admin";

export interface AuthUser {
  name: string;
  phone: string;
  role: AuthRole;
}

interface SavedProfile {
  name: string;
  phone: string;
}

interface AuthState {
  user: AuthUser | null;
  profiles: SavedProfile[];
  login: (phone: string, password: string) => boolean;
  register: (input: { name: string; phone: string }) => void;
  logout: () => void;
}

export function isAdmin(user: AuthUser | null | undefined) {
  return user?.role === "admin";
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      profiles: [],
      login: (phone, password) => {
        const normalized = normalizeMobile(phone);

        const demoUser = verifyDemoLogin(phone, password);
        if (demoUser) {
          const profiles = get().profiles.filter((item) => item.phone !== normalized);
          set({
            profiles: [...profiles, { name: demoUser.name, phone: normalized }],
            user: demoUser,
          });
          return true;
        }

        if (isDemoAccountPhone(phone)) return false;

        if (password.length < 6) return false;

        const existing = get().profiles.find((profile) => profile.phone === normalized);
        const user = existing
          ? { name: existing.name, phone: normalized, role: "user" as const }
          : { name: "کاربر خورشید", phone: normalized, role: "user" as const };
        const profiles = get().profiles.filter((item) => item.phone !== normalized);
        profiles.push({ name: user.name, phone: normalized });
        set({ profiles, user });
        return true;
      },
      register: ({ name, phone }) => {
        const normalized = normalizeMobile(phone);
        const profile: SavedProfile = { name: name.trim(), phone: normalized };
        const profiles = get().profiles.filter((item) => item.phone !== normalized);
        set({
          profiles: [...profiles, profile],
          user: { name: profile.name, phone: normalized, role: "user" },
        });
      },
      logout: () => set({ user: null }),
    }),
    {
      name: "khorshid-auth",
      version: 1,
      migrate: (persisted, fromVersion) => {
        if (fromVersion < 1) {
          const state = persisted as { user?: { name: string; phone: string; role?: AuthRole } };
          if (state?.user && !state.user.role) state.user.role = "user";
        }
        return persisted as AuthState;
      },
    },
  ),
);