import React from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { AppTextInput } from '../common/AppTextInput';
import { CategoryChips } from './CategoryChips';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing } from '../../styles/spacing';

interface Props {
  title: string;
  amount: string;
  description: string;
  category: string;
  date: string;
  loading: boolean;
  errors: Record<string, string>;
  onTitleChange: (v: string) => void;
  onAmountChange: (v: string) => void;
  onDescriptionChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
  onDateChange: (v: string) => void;
  onSubmit: () => void;
}

/** Presentational form — validation lives in useAddExpenseForm. */
export const AddExpenseForm: React.FC<Props> = ({
  title,
  amount,
  description,
  category,
  date,
  loading,
  errors,
  onTitleChange,
  onAmountChange,
  onDescriptionChange,
  onCategoryChange,
  onDateChange,
  onSubmit,
}) => {
  const { colors } = useThemeColors();

  return (
    <View>
      <Text
        variant="headlineSmall"
        style={{ color: colors.text, fontWeight: '700', marginBottom: spacing.md }}
      >
        Add Expense
      </Text>

      <AppTextInput
        label="Title / Name"
        value={title}
        onChangeText={onTitleChange}
        error={!!errors.title}
        errorMessage={errors.title}
      />

      <AppTextInput
        label="Amount"
        value={amount}
        onChangeText={onAmountChange}
        keyboardType="decimal-pad"
        error={!!errors.amount}
        errorMessage={errors.amount}
        left={
          Platform.OS !== 'web' ? (
            <AppTextInput.Icon icon="currency-usd" />
          ) : undefined
        }
      />

      <AppTextInput
        label="Description (optional)"
        value={description}
        onChangeText={onDescriptionChange}
        multiline
        numberOfLines={3}
      />

      <CategoryChips selected={category} onSelect={onCategoryChange} />

      <AppTextInput
        label="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={onDateChange}
        error={!!errors.date}
        errorMessage={errors.date}
        left={
          Platform.OS !== 'web' ? (
            <AppTextInput.Icon icon="calendar" />
          ) : undefined
        }
      />

      <Button
        mode="contained"
        onPress={onSubmit}
        loading={loading}
        disabled={loading}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        Save Expense
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  button: { marginTop: spacing.lg, borderRadius: 12 },
  buttonContent: { paddingVertical: 6 },
});
