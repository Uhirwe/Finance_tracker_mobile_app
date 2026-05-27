import React from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Button, HelperText, Text } from 'react-native-paper';
import { AppTextInput } from '../common/AppTextInput';
import { DEMO_LOGIN_HINT } from '../../constants/demoData';
import type { LoginErrors } from '../../hooks/useLogin';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing } from '../../styles/spacing';

interface Props {
  username: string;
  password: string;
  showPassword: boolean;
  loading: boolean;
  errors: LoginErrors;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onSubmit: () => void;
}

export const LoginForm: React.FC<Props> = ({
  username,
  password,
  showPassword,
  loading,
  errors,
  onUsernameChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
}) => {
  const { colors } = useThemeColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <Text variant="headlineSmall" style={{ color: colors.text, fontWeight: '700' }}>
        Welcome back
      </Text>
      <Text style={{ color: colors.textSecondary, marginBottom: spacing.lg }}>
        Sign in to manage your finances
      </Text>

      {errors.general && (
        <HelperText type="error" visible style={styles.generalError}>
          {errors.general}
        </HelperText>
      )}

      <AppTextInput
        label="Email"
        value={username}
        onChangeText={onUsernameChange}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={!!errors.username}
        errorMessage={errors.username}
        left={
          Platform.OS !== 'web' ? (
            <AppTextInput.Icon icon="email-outline" />
          ) : undefined
        }
      />

      <AppTextInput
        label="Password"
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry={!showPassword}
        error={!!errors.password}
        errorMessage={errors.password}
        left={
          Platform.OS !== 'web' ? (
            <AppTextInput.Icon icon="lock-outline" />
          ) : undefined
        }
        right={
          Platform.OS !== 'web' ? (
            <AppTextInput.Icon
              icon={showPassword ? 'eye-off' : 'eye'}
              onPress={onTogglePassword}
            />
          ) : undefined
        }
      />
      {Platform.OS === 'web' && (
        <Pressable onPress={onTogglePassword} style={styles.showPass}>
          <Text style={{ color: colors.primary, fontSize: 13 }}>
            {showPassword ? 'Hide password' : 'Show password'}
          </Text>
        </Pressable>
      )}

      <Button
        mode="contained"
        onPress={onSubmit}
        loading={loading}
        disabled={loading}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        Sign In
      </Button>

      <Text style={[styles.hint, { color: colors.textSecondary }]}>
        {DEMO_LOGIN_HINT}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  input: { marginBottom: 4 },
  button: { marginTop: spacing.md, borderRadius: 12 },
  buttonContent: { paddingVertical: 6 },
  hint: { textAlign: 'center', marginTop: spacing.md, fontSize: 12 },
  generalError: { marginBottom: spacing.sm },
  showPass: { alignSelf: 'flex-end', marginBottom: spacing.sm, marginTop: -4 },
});
