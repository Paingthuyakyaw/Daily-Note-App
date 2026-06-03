import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import { useOnlineManager } from '@/hooks/use-online-manager';
import { useQueryFocusManager } from '@/hooks/use-query-focus-manager';
import { queryClient } from '@/lib/query-client';

type QueryProviderProps = {
  children: ReactNode;
};

export function QueryProvider({ children }: QueryProviderProps) {
  useOnlineManager();
  useQueryFocusManager();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
