export const queryKeys = {
  all: ['daily-note'] as const,
  notes: () => [...queryKeys.all, 'notes'] as const,
  note: (id: string) => [...queryKeys.notes(), id] as const,
  grammarCheck: () => [...queryKeys.notes(), 'grammar-check'] as const,
} as const;
