import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Text } from 'react-native-paper';
import { useThemeColors } from '../../hooks/useThemeColors';
import { groupByCategory } from '../../utils/expenseAnalytics';
import type { Expense } from '../../types';
import { borderRadius, spacing } from '../../styles/spacing';

interface Props {
  expenses: Expense[];
}

const screenWidth = Dimensions.get('window').width - 48;

export const SpendingChart: React.FC<Props> = ({ expenses }) => {
  const { colors, mode } = useThemeColors();
  const groups = groupByCategory(expenses);

  if (!groups.length) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.surface }]}>
        <Text style={{ color: colors.textSecondary }}>No spending data yet</Text>
      </View>
    );
  }

  const chartData = groups.map((g) => ({
    name: g.name.length > 10 ? g.name.slice(0, 8) + '…' : g.name,
    population: g.amount,
    color: g.color,
    legendFontColor: mode === 'dark' ? '#94A3B8' : '#64748B',
    legendFontSize: 11,
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text variant="titleSmall" style={[styles.title, { color: colors.text }]}>
        Spending by Category
      </Text>
      <PieChart
        data={chartData}
        width={screenWidth}
        height={180}
        chartConfig={{
          color: () => colors.primary,
          labelColor: () => colors.textSecondary,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="12"
        absolute
        hasLegend
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
    elevation: 2,
  },
  title: { alignSelf: 'flex-start', marginBottom: spacing.sm, fontWeight: '600' },
  empty: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
});
