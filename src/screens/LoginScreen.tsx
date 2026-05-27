import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScroll } from '../components/common/KeyboardAwareScroll';
import { LoginForm } from '../components/auth/LoginForm';
import { LoginHeader } from '../components/auth/LoginHeader';
import { useLogin } from '../hooks/useLogin';
import { spacing } from '../styles/spacing';

/** Auth screen — UI only; login logic is in useLogin → AuthContext → authService. */
export const LoginScreen: React.FC = () => {
  const login = useLogin();

  return (
    <LinearGradient
      colors={['#1E3A8A', '#2563EB']}
      style={styles.gradient}
      pointerEvents="box-none"
    >
      <SafeAreaView style={styles.safe} pointerEvents="box-none">
        <KeyboardAwareScroll contentContainerStyle={styles.scroll}>
          <View pointerEvents="auto">
            <LoginHeader />
            <LoginForm
              username={login.username}
              password={login.password}
              showPassword={login.showPassword}
              loading={login.loading}
              errors={login.errors}
              onUsernameChange={login.setUsername}
              onPasswordChange={login.setPassword}
              onTogglePassword={() => login.setShowPassword(!login.showPassword)}
              onSubmit={login.handleLogin}
            />
          </View>
        </KeyboardAwareScroll>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
});
