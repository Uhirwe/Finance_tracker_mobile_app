export interface User {
  id: string;
  username: string;
  password: string;
  name?: string;
  email?: string;
  budget?: number;
  avatar?: string;
  /** Set when logged in via offline demo (MockAPI unavailable). */
  isDemoMode?: boolean;
}

export interface Expense {
  id: string;
  title?: string;
  name?: string;
  amount: number;
  description?: string;
  category: string;
  date: string;
  userId: string;
  createdAt?: string;
}

export type CreateExpensePayload = Omit<Expense, 'id' | 'createdAt'>;

export type ThemeMode = 'light' | 'dark';

export interface LoginForm {
  username: string;
  password: string;
}

export interface ExpenseForm {
  title: string;
  amount: string;
  description: string;
  category: string;
  date: string;
}
