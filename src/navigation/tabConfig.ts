import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { MainTabParamList } from './types';

export const TAB_ICONS: Record<
  keyof MainTabParamList,
  keyof typeof MaterialCommunityIcons.glyphMap
> = {
  Dashboard: 'view-dashboard',
  Expenses: 'format-list-bulleted',
  AddExpense: 'plus-circle',
  Profile: 'account-circle',
};

export const TAB_LABELS: Partial<Record<keyof MainTabParamList, string>> = {
  AddExpense: 'Add',
};
