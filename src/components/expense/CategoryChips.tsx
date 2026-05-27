import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Chip, Text } from 'react-native-paper';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing } from '../../styles/spacing';

interface Props {
  selected: string;
  onSelect: (category: string) => void;
  label?: string;
}

/** Category picker for the Add Expense form. */
export const CategoryChips: React.FC<Props> = ({ selected, onSelect, label = 'Category' }) => {
  const { colors } = useThemeColors();

  return (
    <>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <View style={styles.chips}>
        {EXPENSE_CATEGORIES.map((cat) => (
          <Chip
            key={cat.key}
            selected={selected === cat.key}
            onPress={() => onSelect(cat.key)}
            style={styles.chip}
            icon={cat.icon}
          >
            {cat.label}
          </Chip>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  label: { fontWeight: '600', marginBottom: spacing.sm, marginTop: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.md },
  chip: { marginBottom: 4 },
});
