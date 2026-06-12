import 'react-native-gesture-handler';

import { Stack } from 'expo-router';
import { HeroUINativeProvider } from 'heroui-native';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import '@/global.css';

import { QueryProvider } from '@/providers/query-provider';
import { AppThemeProvider } from '@/providers/theme-provider';
import { selectIsAuthenticated, useBoundStore } from '@/store/client/use-store';

function RootNavigator() {
  const isAuthenticated = useBoundStore(selectIsAuthenticated);
  const [hydrated, setHydrated] = useState(useBoundStore.persist.hasHydrated());

  useEffect(() => {
    const unsubscribe = useBoundStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });

    return unsubscribe;
  }, []);

  if (!hydrated) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="auth" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <QueryProvider>
        <HeroUINativeProvider>
          <AppThemeProvider>
            <RootNavigator />
          </AppThemeProvider>
        </HeroUINativeProvider>
      </QueryProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
