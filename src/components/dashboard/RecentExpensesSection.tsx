import React from 'react';
import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { ExpenseCard } from '../expense/ExpenseCard';
import { useThemeColors } from '../../hooks/useThemeColors';
import type { Expense } from '../../types';
import { spacing } from '../../styles/spacing';

interface Props {
  expenses: Expense[];
  onExpensePress: (id: string) => void;
}

export const RecentExpensesSection: React.FC<Props> = ({
  expenses,
  onExpensePress,
}) => {
  const { colors } = useThemeColors();

  return (
    <>
      <Text variant="titleSmall" style={[styles.title, { color: colors.text }]}>
        Recent Expenses
      </Text>
      {expenses.length === 0 ? (
        <Text style={[styles.empty, { color: colors.textSecondary }]}>
          No expenses yet. Add your first expense!
        </Text>
      ) : (
        expenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            onPress={() => onExpensePress(expense.id)}
          />
        ))
      )}
    </>
  );
};

const styles = StyleSheet.create({
  title: { fontWeight: '600', marginBottom: spacing.sm },
  empty: { textAlign: 'center', padding: 24 },
});
