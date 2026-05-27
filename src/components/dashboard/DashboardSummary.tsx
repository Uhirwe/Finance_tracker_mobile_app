import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BudgetProgress } from '../common/BudgetProgress';
import { SummaryCard } from '../common/SummaryCard';
import { useThemeColors } from '../../hooks/useThemeColors';
import { formatCurrency } from '../../utils/formatters';
import { spacing } from '../../styles/spacing';

interface Props {
  totalSpent: number;
  remaining: number;
  budget: number;
}

export const DashboardSummary: React.FC<Props> = ({ totalSpent, remaining, budget }) => {
  const { colors } = useThemeColors();

  return (
    <>
      <View style={styles.cardsRow}>
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalSpent)}
          icon="cash-minus"
          color={colors.error}
        />
        <View style={styles.gap} />
        <SummaryCard
          title="Remaining"
          value={formatCurrency(remaining)}
          icon="wallet"
          color={colors.secondary}
          subtitle={`of ${formatCurrency(budget)}`}
        />
      </View>
      <BudgetProgress spent={totalSpent} budget={budget} />
    </>
  );
};

const styles = StyleSheet.create({
  cardsRow: { flexDirection: 'row', marginBottom: spacing.md },
  gap: { width: spacing.sm },
});
