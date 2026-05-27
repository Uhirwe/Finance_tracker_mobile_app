import React from 'react';
import { StyleSheet, View } from 'react-native';
import { getCategoryByKey } from '../../constants/categories';
import { useThemeColors } from '../../hooks/useThemeColors';
import type { Expense } from '../../types';
import { formatDate } from '../../utils/formatters';
import { DetailRow } from '../common/DetailRow';
import { borderRadius, spacing } from '../../styles/spacing';

interface Props {
  expense: Expense;
}

export const ExpenseDetailsInfo: React.FC<Props> = ({ expense }) => {
  const { colors } = useThemeColors();
  const category = getCategoryByKey(expense.category);

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <DetailRow label="Category" value={category.label} />
      <DetailRow label="Description" value={expense.description || '—'} />
      <DetailRow label="Date" value={formatDate(expense.date || expense.createdAt || '')} />
      <DetailRow label="User ID" value={String(expense.userId)} />
      {expense.createdAt && (
        <DetailRow label="Created" value={formatDate(expense.createdAt)} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    elevation: 2,
  },
});
