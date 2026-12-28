"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { normalizeMobile } from "@/lib/phone";

export interface AuthUser {
  name: string;
  phone: string;
}

interface SavedProfile {
  name: string;
  phone: string;
}

interface AuthState {
  user: AuthUser | null;
  profiles: SavedProfile[];
  login: (phone: string) => void;
  register: (input: { name: string; phone: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      profiles: [],
      login: (phone) => {
        const normalized = normalizeMobile(phone);
        const existing = get().profiles.find((profile) => profile.phone === normalized);
        set({
          user: existing ?? { name: "کاربر خورشید", phone: normalized },
        });
      },
      register: ({ name, phone }) => {
        const normalized = normalizeMobile(phone);
        const profile: SavedProfile = { name: name.trim(), phone: normalized };
        const profiles = get().profiles.filter((item) => item.phone !== normalized);
        set({
          profiles: [...profiles, profile],
          user: profile,
        });
      },
      logout: () => set({ user: null }),
    }),
    { name: "khorshid-auth" },
  ),
);
