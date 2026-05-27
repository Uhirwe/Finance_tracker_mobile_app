import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { AuthProvider } from '../context/AuthContext';
import { ExpenseProvider } from '../context/ExpenseContext';
import { ThemeProvider, useAppTheme } from '../context/ThemeContext';

/**
 * Composes all global providers in dependency order.
 * Theme → Auth → Expenses (Expenses depends on Auth for userId).
 */
const InnerProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useAppTheme();

  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <ExpenseProvider>{children}</ExpenseProvider>
      </AuthProvider>
    </PaperProvider>
  );
};

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider>
    <InnerProviders>{children}</InnerProviders>
  </ThemeProvider>
);
