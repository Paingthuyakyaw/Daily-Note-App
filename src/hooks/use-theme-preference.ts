import { useColorScheme } from '@/hooks/use-color-scheme';
import type { ThemePreference } from '@/store/client/theme.slice';
import { useBoundStore } from '@/store/client/use-store';

export function useThemePreference() {
  const themePreference = useBoundStore((state) => state.themePreference);
  const setThemePreference = useBoundStore((state) => state.setThemePreference);
  const colorScheme = useColorScheme();
  const resolvedScheme = colorScheme === 'dark' ? 'dark' : 'light';

  return {
    themePreference,
    setThemePreference,
    resolvedScheme,
  };
}

export type { ThemePreference };
