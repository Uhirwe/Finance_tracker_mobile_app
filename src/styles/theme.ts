import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import type { ThemeMode } from '../types';

export const lightColors = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  secondary: '#10B981',
  accent: '#8B5CF6',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceVariant: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  error: '#EF4444',
  warning: '#F59E0B',
  success: '#10B981',
  cardShadow: 'rgba(15, 23, 42, 0.08)',
};

export const darkColors = {
  primary: '#3B82F6',
  primaryDark: '#2563EB',
  secondary: '#34D399',
  accent: '#A78BFA',
  background: '#0F172A',
  surface: '#1E293B',
  surfaceVariant: '#334155',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#334155',
  error: '#F87171',
  warning: '#FBBF24',
  success: '#34D399',
  cardShadow: 'rgba(0, 0, 0, 0.3)',
};

export const getPaperTheme = (mode: ThemeMode) => {
  const colors = mode === 'dark' ? darkColors : lightColors;
  const base = mode === 'dark' ? MD3DarkTheme : MD3LightTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      secondary: colors.secondary,
      background: colors.background,
      surface: colors.surface,
      error: colors.error,
      onPrimary: '#FFFFFF',
      onSurface: colors.text,
      outline: colors.border,
    },
    custom: colors,
  };
};

export type AppTheme = ReturnType<typeof getPaperTheme>;
