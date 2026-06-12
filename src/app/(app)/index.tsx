import { Button, Card, Description, Label, TextArea, TextField } from 'heroui-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GrammarMatchCard } from '@/components/grammar/grammar-match-card';
import { useGrammarCheckForm } from '@/hooks/use-grammar-check-form';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { text, textError, formError, matches, setText, check, isPending } =
    useGrammarCheckForm();

  const showFeedback = matches !== null;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.backgroundMuted }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.brand, { color: theme.text }]}>༄ DAILY NOTE ༄</Text>
        </View>

        <View style={styles.hero}>
          <Text style={[styles.heroTitle, { color: theme.heroTitle }]}>Grammar Checker</Text>
          <Text style={[styles.heroSubtitle, { color: theme.heroSubtitle }]}>
            Perfect your writing with AI-powered grammar, spelling, and punctuation checking
          </Text>
        </View>

        <Card className="gap-3">
          <TextField isInvalid={!!textError}>
            <Label className="text-lg font-semibold">Your Text</Label>
            <TextArea
              placeholder="Type or paste your text here..."
              value={text}
              onChangeText={setText}
              numberOfLines={6}
            />
            <Description>Enter the text you want to analyze</Description>
            {textError ? (
              <Text style={[styles.fieldError, { color: theme.error }]}>{textError}</Text>
            ) : null}
          </TextField>
          {formError ? (
            <Text style={[styles.formError, { color: theme.error }]}>{formError}</Text>
          ) : null}
          <Button className="rounded-lg" onPress={check} isDisabled={isPending}>
            {isPending ? 'Checking...' : 'Check Grammar'}
          </Button>
        </Card>

        {showFeedback ? (
          <View style={styles.feedback}>
            <Text style={[styles.feedbackTitle, { color: theme.feedbackTitle }]}>
              {matches.length === 0
                ? 'No issues found'
                : `${matches.length} issue${matches.length === 1 ? '' : 's'} found`}
            </Text>
            {matches.map((match, index) => (
              <GrammarMatchCard key={`${match.ruleId}-${match.offset}`} match={match} index={index} />
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 16,
  },
  header: {
    paddingTop: 8,
  },
  brand: {
    fontSize: 20,
    fontWeight: '600',
  },
  hero: {
    marginVertical: 16,
    gap: 8,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  fieldError: {
    fontSize: 14,
    marginTop: 4,
  },
  formError: {
    fontSize: 14,
  },
  feedback: {
    gap: 12,
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
});
