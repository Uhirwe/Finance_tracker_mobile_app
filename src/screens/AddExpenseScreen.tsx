import React from 'react';
import { StyleSheet } from 'react-native';
import { AddExpenseForm } from '../components/expense/AddExpenseForm';
import { KeyboardAwareScroll } from '../components/common/KeyboardAwareScroll';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { useAddExpenseForm } from '../hooks/useAddExpenseForm';
import { spacing } from '../styles/spacing';

/** Add expense — form UI in component, validation/submit in useAddExpenseForm. */
export const AddExpenseScreen: React.FC = () => {
  const form = useAddExpenseForm();

  return (
    <ScreenContainer>
      <KeyboardAwareScroll contentContainerStyle={styles.scroll}>
          <AddExpenseForm
            title={form.title}
            amount={form.amount}
            description={form.description}
            category={form.category}
            date={form.date}
            loading={form.loading}
            errors={form.errors}
            onTitleChange={form.setTitle}
            onAmountChange={form.setAmount}
            onDescriptionChange={form.setDescription}
            onCategoryChange={form.setCategory}
            onDateChange={form.setDate}
            onSubmit={form.handleSubmit}
          />
      </KeyboardAwareScroll>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl },
});
