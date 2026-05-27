import { useAppTheme } from '../context/ThemeContext';

/** Shortcut for theme.custom — use in all styled components. */
export const useThemeColors = () => {
  const { theme, mode, toggleTheme, setMode } = useAppTheme();
  return { colors: theme.custom, theme, mode, toggleTheme, setMode };
};
