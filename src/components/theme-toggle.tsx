import { Button, Card, Label } from 'heroui-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ThemePreference } from '@/hooks/use-theme-preference';
import { useThemePreference } from '@/hooks/use-theme-preference';
import { useTheme } from '@/hooks/use-theme';

const OPTIONS: { value: ThemePreference; label: string; description: string }[] = [
  { value: 'system', label: 'System', description: 'Follow device settings' },
  { value: 'light', label: 'Light', description: 'Always use light mode' },
  { value: 'dark', label: 'Dark', description: 'Always use dark mode' },
];

export function ThemeToggle() {
  const { themePreference, setThemePreference, resolvedScheme } = useThemePreference();
  const theme = useTheme();

  return (
    <Card className="gap-3">
      <View style={styles.header}>
        <Label className="text-lg font-semibold">Appearance</Label>
        <Text style={[styles.current, { color: theme.textSecondary }]}>
          Currently {resolvedScheme === 'dark' ? 'dark' : 'light'}
        </Text>
      </View>
      <View style={styles.options}>
        {OPTIONS.map((option) => {
          const selected = themePreference === option.value;

          return (
            <Pressable
              key={option.value}
              onPress={() => setThemePreference(option.value)}
              style={[
                styles.option,
                {
                  backgroundColor: selected ? theme.backgroundSelected : theme.backgroundElement,
                  borderColor: selected ? theme.text : theme.backgroundSelected,
                },
              ]}>
              <Text style={[styles.optionLabel, { color: theme.text }]}>{option.label}</Text>
              <Text style={[styles.optionDescription, { color: theme.textSecondary }]}>
                {option.description}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Button
        className="rounded-lg"
        variant="secondary"
        onPress={() =>
          setThemePreference(resolvedScheme === 'dark' ? 'light' : 'dark')
        }>
        Switch to {resolvedScheme === 'dark' ? 'light' : 'dark'} mode
      </Button>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  current: {
    fontSize: 14,
  },
  options: {
    gap: 8,
  },
  option: {
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 2,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  optionDescription: {
    fontSize: 13,
  },
});
