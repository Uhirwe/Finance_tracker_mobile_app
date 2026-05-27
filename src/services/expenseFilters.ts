import type { Expense } from '../types';

/** Keeps only expenses belonging to the logged-in user. */
export const filterExpensesByUser = (
  expenses: Expense[],
  userId: string
): Expense[] => expenses.filter((e) => String(e.userId) === String(userId));
