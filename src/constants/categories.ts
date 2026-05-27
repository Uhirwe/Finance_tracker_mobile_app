import { MaterialCommunityIcons } from '@expo/vector-icons';

export type CategoryKey =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'bills'
  | 'entertainment'
  | 'health'
  | 'education'
  | 'other';

export interface ExpenseCategory {
  key: CategoryKey;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { key: 'food', label: 'Food & Dining', icon: 'food', color: '#FF6B6B' },
  { key: 'transport', label: 'Transport', icon: 'car', color: '#4ECDC4' },
  { key: 'shopping', label: 'Shopping', icon: 'shopping', color: '#45B7D1' },
  { key: 'bills', label: 'Bills', icon: 'file-document', color: '#96CEB4' },
  { key: 'entertainment', label: 'Entertainment', icon: 'movie', color: '#FFEAA7' },
  { key: 'health', label: 'Health', icon: 'heart-pulse', color: '#DDA0DD' },
  { key: 'education', label: 'Education', icon: 'school', color: '#98D8C8' },
  { key: 'other', label: 'Other', icon: 'dots-horizontal', color: '#A8A8A8' },
];

export const getCategoryByKey = (key: string): ExpenseCategory =>
  EXPENSE_CATEGORIES.find((c) => c.key === key) ?? EXPENSE_CATEGORIES[7];
