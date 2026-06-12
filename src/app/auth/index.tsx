import { Link } from 'expo-router';
import { Button, FieldError, Input, Label, TextField } from 'heroui-native';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthBackground } from '@/components/auth-background';
import { useLoginForm } from '@/hooks/use-login-form';
import { useTheme } from '@/hooks/use-theme';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { email, password, errors, setField, submit, isPending } = useLoginForm();

  return (
    <AuthBackground>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>༄ DAILY NOTE ༄</Text>
        </View>
        <View style={styles.sheetAnchor}>
          <View
            style={[
              styles.sheet,
              {
                backgroundColor: theme.sheetBackground,
                paddingBottom: insets.bottom + 24,
              },
            ]}>
            <Text style={[styles.cardTitle, { color: theme.sheetTitle }]}>
              Please Login Your Account
            </Text>
            <TextField isInvalid={!!errors.email}>
              <Label>Email</Label>
              <Input
                placeholder="Enter your email"
                value={email}
                onChangeText={(value) => setField('email', value)}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
              />
              {errors.email ? <FieldError>{errors.email}</FieldError> : null}
            </TextField>
            <TextField isInvalid={!!errors.password}>
              <Label>Password</Label>
              <Input
                placeholder="Enter your password"
                value={password}
                onChangeText={(value) => setField('password', value)}
                secureTextEntry
                textContentType="password"
              />
              {errors.password ? <FieldError>{errors.password}</FieldError> : null}
            </TextField>
            {errors.form ? (
              <Text style={[styles.formError, { color: theme.error }]}>{errors.form}</Text>
            ) : null}
            <View style={styles.linkRow}>
              <Link className="text-blue-600" href="/auth/register">
                Create account?
              </Link>
            </View>
            <Button className="mt-3 rounded-lg" onPress={submit} isDisabled={isPending}>
              {isPending ? 'Logging in...' : 'Log in'}
            </Button>
          </View>
        </View>
      </SafeAreaView>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  sheetAnchor: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    paddingHorizontal: 20,
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  formError: {
    fontSize: 14,
  },
});
