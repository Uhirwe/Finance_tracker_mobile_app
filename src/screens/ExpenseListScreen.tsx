import React, { useCallback } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { Chip, Searchbar, Text } from 'react-native-paper';
import { CategoryFilterBar } from '../components/expense/CategoryFilterBar';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { EmptyState } from '../components/common/EmptyState';
import { ExpenseCard } from '../components/expense/ExpenseCard';
import { ExpenseSkeleton } from '../components/expense/ExpenseSkeleton';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { useDeleteExpense } from '../hooks/useDeleteExpense';
import { useExpenseList } from '../hooks/useExpenseList';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useThemeColors } from '../hooks/useThemeColors';
import { spacing } from '../styles/spacing';

/** Expense list — search/filter via useExpenseList, delete via useDeleteExpense. */
export const ExpenseListScreen: React.FC = () => {
  const { colors } = useThemeColors();
  const { goToExpenseDetails } = useAppNavigation();
  const {
    filtered,
    search,
    setSearch,
    category,
    setCategory,
    sortDesc,
    setSortDesc,
    expenses,
    isLoading,
    fetchExpenses,
  } = useExpenseList();

  const deleteFlow = useDeleteExpense();

  const renderItem = useCallback(
    ({ item }: { item: (typeof filtered)[0] }) => (
      <ExpenseCard
        expense={item}
        onPress={() => goToExpenseDetails(item.id)}
        onDelete={() => deleteFlow.requestDelete(item.id)}
      />
    ),
    [goToExpenseDetails, deleteFlow.requestDelete]
  );

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={{ color: colors.text, fontWeight: '700' }}>
          Expenses
        </Text>
        <Chip
          icon={sortDesc ? 'sort-descending' : 'sort-ascending'}
          onPress={() => setSortDesc(!sortDesc)}
          compact
        >
          {sortDesc ? 'Newest' : 'Oldest'}
        </Chip>
      </View>

      <Searchbar
        placeholder="Search expenses..."
        value={search}
        onChangeText={setSearch}
        style={[styles.search, { backgroundColor: colors.surface }]}
        inputStyle={{ color: colors.text }}
      />

      <CategoryFilterBar
        selectedCategory={category}
        onSelectCategory={setCategory}
      />

      {isLoading && expenses.length === 0 ? (
        <View style={styles.list}>
          <ExpenseSkeleton />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={fetchExpenses}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <EmptyState
              title="No expenses found"
              message={
                search || category
                  ? 'Try adjusting your search or filters'
                  : 'Start tracking your spending by adding an expense'
              }
            />
          }
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews
        />
      )}

      <ConfirmModal
        visible={deleteFlow.isModalVisible}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        onConfirm={deleteFlow.confirmDelete}
        onDismiss={deleteFlow.cancelDelete}
        loading={deleteFlow.deleting}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  search: { margin: spacing.md, marginBottom: spacing.sm, elevation: 0 },
  list: { paddingHorizontal: spacing.md, paddingBottom: spacing.xxl, flexGrow: 1 },
});
