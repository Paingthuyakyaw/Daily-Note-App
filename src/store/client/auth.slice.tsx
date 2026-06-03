import type { StateCreator } from 'zustand';

export interface AuthSlice {
  token: string;
  setAuth: (token: string) => void;
  removeAuth: () => void;
}

export const createAuthSlice: StateCreator<AuthSlice> = (set) => ({
  token: '',
  setAuth: (token) => set({ token }),
  removeAuth: () => set({ token: '' }),
});
