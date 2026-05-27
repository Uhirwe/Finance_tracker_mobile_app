import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';
import { getCategoryByKey } from '../../constants/categories';
import { useThemeColors } from '../../hooks/useThemeColors';
import type { Expense } from '../../types';
import { formatCurrency, getExpenseTitle } from '../../utils/formatters';
import { borderRadius, spacing } from '../../styles/spacing';

interface Props {
  expense: Expense;
}

export const ExpenseDetailsHero: React.FC<Props> = ({ expense }) => {
  const { colors } = useThemeColors();
  const category = getCategoryByKey(expense.category);

  return (
    <View style={[styles.hero, { backgroundColor: colors.surface }]}>
      <View style={[styles.icon, { backgroundColor: category.color + '25' }]}>
        <MaterialCommunityIcons name={category.icon} size={40} color={category.color} />
      </View>
      <Text
        variant="headlineSmall"
        style={{ color: colors.text, fontWeight: '700', marginTop: 16 }}
      >
        {getExpenseTitle(expense)}
      </Text>
      <Text
        variant="headlineMedium"
        style={{ color: colors.primary, fontWeight: '800', marginTop: 8 }}
      >
        {formatCurrency(Number(expense.amount))}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    elevation: 2,
  },
  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
