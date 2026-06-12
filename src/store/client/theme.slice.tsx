import type { StateCreator } from 'zustand';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface ThemeSlice {
  themePreference: ThemePreference;
  setThemePreference: (preference: ThemePreference) => void;
}

export const createThemeSlice: StateCreator<ThemeSlice> = (set) => ({
  themePreference: 'system',
  setThemePreference: (themePreference) => set({ themePreference }),
});
