import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { expenseService } from '../services/expenseService';
import type { Expense } from '../types';
import { getErrorMessage } from '../utils/errors';

/** Loads expense from cache first, then API if needed. */
export const useExpenseDetails = (expenseId: string) => {
  const { user } = useAuth();
  const { getExpenseById } = useExpenses();
  const cached = getExpenseById(expenseId);

  const [expense, setExpense] = useState<Expense | null>(cached ?? null);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cached) {
      setExpense(cached);
      setLoading(false);
      return;
    }

    expenseService
      .fetchById(expenseId, user?.id)
      .then(setExpense)
      .catch((err) =>
        setError(getErrorMessage(err, 'Failed to load expense'))
      )
      .finally(() => setLoading(false));
  }, [expenseId, cached, user?.id]);

  return { expense, loading, error };
};
