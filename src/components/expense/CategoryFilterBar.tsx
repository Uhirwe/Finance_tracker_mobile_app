import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Chip } from 'react-native-paper';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { spacing } from '../../styles/spacing';

interface Props {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

/** Horizontal filter chips for the expense list screen. */
export const CategoryFilterBar: React.FC<Props> = ({
  selectedCategory,
  onSelectCategory,
}) => (
  <View style={styles.container}>
    <Chip
      selected={!selectedCategory}
      onPress={() => onSelectCategory(null)}
      compact
      style={styles.chip}
    >
      All
    </Chip>
    {EXPENSE_CATEGORIES.map((cat) => (
      <Chip
        key={cat.key}
        selected={selectedCategory === cat.key}
        onPress={() =>
          onSelectCategory(selectedCategory === cat.key ? null : cat.key)
        }
        compact
        style={styles.chip}
      >
        {cat.label}
      </Chip>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    gap: 6,
    marginBottom: spacing.sm,
  },
  chip: { marginBottom: 4 },
});
