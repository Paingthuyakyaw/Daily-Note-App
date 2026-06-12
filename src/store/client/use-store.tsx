import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { secureStorage } from '@/lib/secure-storage';

import { createAuthSlice, type AuthSlice } from './auth.slice';
import { createThemeSlice, type ThemeSlice } from './theme.slice';

export const AUTH_STORAGE_KEY = 'auth-storage';

export type BoundStore = AuthSlice & ThemeSlice;

export const useBoundStore = create<BoundStore>()(
  persist(
    (...args) => ({
      ...createAuthSlice(...args),
      ...createThemeSlice(...args),
    }),
    {
      name: AUTH_STORAGE_KEY,
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({
        token: state.token,
        themePreference: state.themePreference,
      }),
    },
  ),
);

export const selectIsAuthenticated = (state: BoundStore) => state.token.length > 0;
