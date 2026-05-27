import React from 'react';
import { RefreshControl, ScrollView, StyleSheet } from 'react-native';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { DashboardSummary } from '../components/dashboard/DashboardSummary';
import { RecentExpensesSection } from '../components/dashboard/RecentExpensesSection';
import { QuickActions } from '../components/dashboard/QuickActions';
import { SpendingChart } from '../components/dashboard/SpendingChart';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { useDashboardData } from '../hooks/useDashboardData';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useThemeColors } from '../hooks/useThemeColors';
import { spacing } from '../styles/spacing';

/** Dashboard — composes section components; data from useDashboardData hook. */
export const DashboardScreen: React.FC = () => {
  const { colors } = useThemeColors();
  const { goToTab, goToExpenseDetails } = useAppNavigation();
  const {
    user,
    expenses,
    isLoading,
    budget,
    totalSpent,
    remaining,
    recentExpenses,
    refresh,
  } = useDashboardData();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <DashboardHeader user={user} />
        <DashboardSummary
          totalSpent={totalSpent}
          remaining={remaining}
          budget={budget}
        />
        <QuickActions
          actions={[
            {
              label: 'Add',
              icon: 'plus-circle',
              color: colors.primary,
              onPress: () => goToTab('AddExpense'),
            },
            {
              label: 'Expenses',
              icon: 'format-list-bulleted',
              color: colors.accent,
              onPress: () => goToTab('Expenses'),
            },
            {
              label: 'Profile',
              icon: 'account',
              color: colors.secondary,
              onPress: () => goToTab('Profile'),
            },
          ]}
        />
        <SpendingChart expenses={expenses} />
        <RecentExpensesSection
          expenses={recentExpenses}
          onExpensePress={goToExpenseDetails}
        />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl },
});
