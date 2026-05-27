import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';
import { getCategoryByKey } from '../../constants/categories';
import { useThemeColors } from '../../hooks/useThemeColors';
import type { Expense } from '../../types';
import { formatCurrency, formatShortDate, getExpenseTitle } from '../../utils/formatters';
import { borderRadius, spacing } from '../../styles/spacing';

interface Props {
  expense: Expense;
  onPress: () => void;
  onDelete?: () => void;
}

export const ExpenseCard: React.FC<Props> = ({ expense, onPress, onDelete }) => {
  const { colors } = useThemeColors();
  const category = getCategoryByKey(expense.category);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.icon, { backgroundColor: category.color + '25' }]}>
        <MaterialCommunityIcons
          name={category.icon}
          size={22}
          color={category.color}
        />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {getExpenseTitle(expense)}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
          {category.label} · {formatShortDate(expense.date || expense.createdAt || '')}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.amount, { color: colors.text }]}>
          {formatCurrency(Number(expense.amount))}
        </Text>
        {onDelete && (
          <TouchableOpacity onPress={onDelete} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <MaterialCommunityIcons name="delete-outline" size={20} color={colors.error} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    elevation: 1,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: { flex: 1, marginLeft: spacing.md },
  title: { fontWeight: '600', fontSize: 15 },
  right: { alignItems: 'flex-end', gap: 4 },
  amount: { fontWeight: '700', fontSize: 15 },
});
