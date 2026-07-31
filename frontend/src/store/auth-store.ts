'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthSession } from '@/types';

interface AuthState {
  session: AuthSession | null;
  hydrated: boolean;
  login: (session: AuthSession) => void;
  logout: () => void;
  setHydrated: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      hydrated: false,
      login: (session) => set({ session }),
      logout: () => set({ session: null }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: 'aidds-auth',
      partialize: (state) => ({ session: state.session }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);

export function useSession() {
  return useAuthStore((state) => state.session);
}

export function useIsAuthenticated() {
  return useAuthStore((state) => Boolean(state.session));
}

export function isSessionExpired(session: AuthSession): boolean {
  return new Date(session.expiresAt).getTime() < Date.now();
}
