import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import type { AppTheme } from '../styles/theme';

/** Builds React Navigation theme from our app theme. */
export const buildNavigationTheme = (mode: 'light' | 'dark', theme: AppTheme) => {
  const colors = theme.custom;
  const base = mode === 'dark' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };
};
