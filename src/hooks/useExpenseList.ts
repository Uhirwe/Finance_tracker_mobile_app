import { useEffect } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { useFilteredExpenses } from './useFilteredExpenses';

/** Loads expenses on mount and exposes filter/search state. */
export const useExpenseList = () => {
  const { expenses, isLoading, fetchExpenses } = useExpenses();
  const filters = useFilteredExpenses(expenses);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  return { ...filters, expenses, isLoading, fetchExpenses };
};
