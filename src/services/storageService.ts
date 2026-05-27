import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/config';
import type { Expense, ThemeMode, User } from '../types';

export const storageService = {
  async saveUser(user: User): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  async getUser(): Promise<User | null> {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return raw ? (JSON.parse(raw) as User) : null;
  },

  async removeUser(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
  },

  async saveTheme(mode: ThemeMode): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, mode);
  },

  async getTheme(): Promise<ThemeMode | null> {
    return (await AsyncStorage.getItem(STORAGE_KEYS.THEME)) as ThemeMode | null;
  },

  async cacheExpenses(expenses: Expense[]): Promise<void> {
    await AsyncStorage.setItem(
      STORAGE_KEYS.EXPENSES_CACHE,
      JSON.stringify({ expenses, cachedAt: Date.now() })
    );
  },

  async getCachedExpenses(): Promise<Expense[] | null> {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.EXPENSES_CACHE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { expenses: Expense[] };
    return parsed.expenses ?? null;
  },
};
