import type { Expense, User } from '../types';

/** Used when MockAPI returns 402 (no subscription) so the app remains demoable. */
export const DEMO_USERS: User[] = [
  {
    id: 'demo-user-1',
    username: 'demo@abcd.com',
    password: 'demo123',
    name: 'Demo User',
    email: 'demo@abcd.com',
    budget: 5000,
  },
  {
    id: 'demo-user-2',
    username: 'user@email.com',
    password: 'password123',
    name: 'John Doe',
    email: 'user@email.com',
    budget: 5000,
  },
];

export const DEMO_EXPENSES: Expense[] = [
  {
    id: 'demo-exp-1',
    title: 'Grocery Shopping',
    amount: 85.5,
    description: 'Weekly groceries',
    category: 'food',
    date: '2026-05-20',
    userId: 'demo-user-1',
  },
  {
    id: 'demo-exp-2',
    title: 'Bus Pass',
    amount: 45,
    description: 'Monthly transport',
    category: 'transport',
    date: '2026-05-18',
    userId: 'demo-user-1',
  },
  {
    id: 'demo-exp-3',
    title: 'Netflix',
    amount: 15.99,
    description: 'Subscription',
    category: 'entertainment',
    date: '2026-05-15',
    userId: 'demo-user-1',
  },
];

export const DEMO_LOGIN_HINT =
  'Demo: demo@abcd.com / demo123 (works when MockAPI is inactive)';
