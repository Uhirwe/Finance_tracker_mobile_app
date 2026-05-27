import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { LoadingOverlay } from '../components/common/LoadingOverlay';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ExpenseDetailsHero } from '../components/expense/ExpenseDetailsHero';
import { ExpenseDetailsInfo } from '../components/expense/ExpenseDetailsInfo';
import { useDeleteExpense } from '../hooks/useDeleteExpense';
import { useExpenseDetails } from '../hooks/useExpenseDetails';
import { useThemeColors } from '../hooks/useThemeColors';
import type { RootStackParamList } from '../navigation/types';
import { spacing } from '../styles/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'ExpenseDetails'>;

/** Expense detail — loads data via useExpenseDetails, delete via useDeleteExpense. */
export const ExpenseDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { expenseId } = route.params;
  const { colors } = useThemeColors();
  const { expense, loading, error } = useExpenseDetails(expenseId);

  const deleteFlow = useDeleteExpense({
    onSuccess: () => navigation.goBack(),
  });

  if (loading) return <LoadingOverlay message="Loading expense..." />;

  if (error || !expense) {
    return (
      <ScreenContainer edges={[]}>
        <View style={styles.center}>
          <Text style={{ color: colors.error }}>{error ?? 'Expense not found'}</Text>
          <Button onPress={() => navigation.goBack()} style={{ marginTop: 16 }}>
            Go Back
          </Button>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={[]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ExpenseDetailsHero expense={expense} />
        <ExpenseDetailsInfo expense={expense} />
        <Button
          mode="outlined"
          textColor={colors.error}
          icon="delete"
          onPress={() => deleteFlow.requestDelete(expenseId)}
          style={styles.deleteBtn}
        >
          Delete Expense
        </Button>
      </ScrollView>

      <ConfirmModal
        visible={deleteFlow.isModalVisible}
        title="Delete Expense"
        message="Are you sure you want to permanently delete this expense?"
        onConfirm={deleteFlow.confirmDelete}
        onDismiss={deleteFlow.cancelDelete}
        loading={deleteFlow.deleting}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
  deleteBtn: { borderColor: '#EF4444' },
});
