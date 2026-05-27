import type { Expense } from '../types';
import { getCategoryByKey } from '../constants/categories';

export const filterUserExpenses = (expenses: Expense[], userId: string): Expense[] =>
  expenses.filter((e) => String(e.userId) === String(userId));

export const calculateTotal = (expenses: Expense[]): number =>
  expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);

export const groupByCategory = (
  expenses: Expense[]
): { name: string; amount: number; color: string; legendFontColor: string }[] => {
  const map = new Map<string, number>();
  expenses.forEach((e) => {
    const key = e.category || 'other';
    map.set(key, (map.get(key) || 0) + Number(e.amount));
  });
  return Array.from(map.entries()).map(([key, amount]) => {
    const cat = getCategoryByKey(key);
    return {
      name: cat.label,
      amount,
      color: cat.color,
      legendFontColor: '#64748B',
    };
  });
};

export const getRecentExpenses = (expenses: Expense[], limit = 5): Expense[] =>
  [...expenses]
    .sort((a, b) => new Date(b.date || b.createdAt || 0).getTime() - new Date(a.date || a.createdAt || 0).getTime())
    .slice(0, limit);

export const getBudgetProgress = (spent: number, budget: number) => {
  const percentage = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const remaining = Math.max(budget - spent, 0);
  const overBudget = spent > budget;
  return { percentage, remaining, overBudget };
};
