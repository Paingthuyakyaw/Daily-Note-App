import { Card } from 'heroui-native';
import { StyleSheet, Text, View } from 'react-native';

import type { GrammarMatch } from '@/types/grammar';

const MAX_REPLACEMENTS = 4;

type GrammarMatchCardProps = {
  match: GrammarMatch;
  index: number;
};

export function GrammarMatchCard({ match, index }: GrammarMatchCardProps) {
  const suggestions = match.replacements.slice(0, MAX_REPLACEMENTS);

  return (
    <Card className="gap-2">
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{index + 1}</Text>
        </View>
        <Text style={styles.shortMessage}>{match.shortMessage}</Text>
      </View>
      <Text style={styles.message}>{match.message}</Text>
      {suggestions.length > 0 ? (
        <View style={styles.suggestions}>
          <Text style={styles.suggestionsLabel}>Suggestions</Text>
          <View style={styles.chipRow}>
            {suggestions.map((replacement) => (
              <View key={replacement} style={styles.chip}>
                <Text style={styles.chipText}>{replacement}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    backgroundColor: '#7c3aed',
    minWidth: 22,
    borderRadius: 11,
    paddingVertical: 2,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  shortMessage: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1c1917',
  },
  message: {
    fontSize: 14,
    color: '#57534e',
    lineHeight: 20,
  },
  suggestions: {
    gap: 6,
    marginTop: 4,
  },
  suggestionsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#78716c',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#ede9fe',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5b21b6',
  },
});
