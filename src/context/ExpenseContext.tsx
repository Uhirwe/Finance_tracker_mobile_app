import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { expenseService } from '../services/expenseService';
import { filterExpensesByUser } from '../services/expenseFilters';
import type { CreateExpensePayload, Expense } from '../types';
import { getErrorMessage } from '../utils/errors';
import { useAuth } from './AuthContext';

interface ExpenseContextValue {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
  fetchExpenses: () => Promise<void>;
  addExpense: (payload: CreateExpensePayload) => Promise<Expense>;
  deleteExpense: (id: string) => Promise<void>;
  getExpenseById: (id: string) => Expense | undefined;
}

const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExpenses = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await expenseService.fetchAll(user.id);
      const userExpenses = filterExpensesByUser(data, user.id);
      setExpenses(userExpenses.length ? userExpenses : data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load expenses'));
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const addExpense = useCallback(
    async (payload: CreateExpensePayload) => {
      const created = await expenseService.create(payload);
      setExpenses((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const deleteExpense = useCallback(async (id: string) => {
    let rollback: Expense[] = [];
    setExpenses((prev) => {
      rollback = prev;
      return prev.filter((e) => e.id !== id);
    });
    try {
      await expenseService.remove(id, user?.id);
    } catch (err) {
      setExpenses(rollback);
      throw err;
    }
  }, [user?.id]);

  const getExpenseById = useCallback(
    (id: string) => expenses.find((e) => e.id === id),
    [expenses]
  );

  const value = useMemo(
    () => ({
      expenses,
      isLoading,
      error,
      fetchExpenses,
      addExpense,
      deleteExpense,
      getExpenseById,
    }),
    [expenses, isLoading, error, fetchExpenses, addExpense, deleteExpense, getExpenseById]
  );

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
};

export const useExpenses = (): ExpenseContextValue => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used within ExpenseProvider');
  return ctx;
};
