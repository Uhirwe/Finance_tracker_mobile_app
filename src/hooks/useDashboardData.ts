import { useCallback, useEffect } from 'react';
import { DEFAULT_BUDGET } from '../constants/config';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { useBudgetAlert } from './useBudgetAlert';
import {
  calculateTotal,
  getRecentExpenses,
} from '../utils/expenseAnalytics';

/** Aggregates all data the dashboard needs in one place. */
export const useDashboardData = () => {
  const { user } = useAuth();
  const { expenses, isLoading, fetchExpenses } = useExpenses();

  const budget = user?.budget ?? DEFAULT_BUDGET;
  const totalSpent = calculateTotal(expenses);
  const recentExpenses = getRecentExpenses(expenses, 5);
  const remaining = Math.max(budget - totalSpent, 0);

  useBudgetAlert(totalSpent, budget);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const refresh = useCallback(() => fetchExpenses(), [fetchExpenses]);

  return {
    user,
    expenses,
    isLoading,
    budget,
    totalSpent,
    remaining,
    recentExpenses,
    refresh,
  };
};
