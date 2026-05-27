import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar, Text } from 'react-native-paper';
import { useThemeColors } from '../../hooks/useThemeColors';
import { formatCurrency } from '../../utils/formatters';
import { borderRadius, spacing } from '../../styles/spacing';

interface Props {
  spent: number;
  budget: number;
}

export const BudgetProgress: React.FC<Props> = ({ spent, budget }) => {
  const { colors } = useThemeColors();
  const progress = budget > 0 ? Math.min(spent / budget, 1) : 0;
  const overBudget = spent > budget;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <Text variant="titleSmall" style={{ color: colors.text, fontWeight: '600' }}>
          Monthly Budget
        </Text>
        <Text style={{ color: overBudget ? colors.error : colors.secondary, fontWeight: '600' }}>
          {Math.round(progress * 100)}%
        </Text>
      </View>
      <ProgressBar
        progress={progress}
        color={overBudget ? colors.error : colors.primary}
        style={[styles.bar, { backgroundColor: colors.surfaceVariant }]}
      />
      <View style={styles.footer}>
        <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
          Spent: {formatCurrency(spent)}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
          Budget: {formatCurrency(budget)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  bar: { height: 8, borderRadius: borderRadius.full },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
});
