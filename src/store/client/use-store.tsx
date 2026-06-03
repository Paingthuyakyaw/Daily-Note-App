import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { secureStorage } from '@/lib/secure-storage';

import { createAuthSlice, type AuthSlice } from './auth.slice';

export const AUTH_STORAGE_KEY = 'auth-storage';

export const useBoundStore = create<AuthSlice>()(
  persist(
    (...args) => ({
      ...createAuthSlice(...args),
    }),
    {
      name: AUTH_STORAGE_KEY,
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({ token: state.token }),
    },
  ),
);

export const selectIsAuthenticated = (state: AuthSlice) => state.token.length > 0;
