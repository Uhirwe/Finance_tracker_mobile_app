import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_EXPENSES } from '../constants/demoData';
import type { CreateExpensePayload, Expense } from '../types';

const localKey = (userId: string) => `@abcd_demo_expenses_${userId}`;

export const demoStorageService = {
  async getExpenses(userId: string): Promise<Expense[]> {
    const raw = await AsyncStorage.getItem(localKey(userId));
    if (raw) return JSON.parse(raw) as Expense[];
    const seeded = DEMO_EXPENSES.filter((e) => e.userId === userId);
    await this.saveExpenses(userId, seeded);
    return seeded;
  },

  async saveExpenses(userId: string, expenses: Expense[]): Promise<void> {
    await AsyncStorage.setItem(localKey(userId), JSON.stringify(expenses));
  },

  async addExpense(userId: string, payload: CreateExpensePayload): Promise<Expense> {
    const list = await this.getExpenses(userId);
    const created: Expense = {
      ...payload,
      id: `local-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    await this.saveExpenses(userId, [created, ...list]);
    return created;
  },

  async removeExpense(userId: string, id: string): Promise<void> {
    const list = await this.getExpenses(userId);
    await this.saveExpenses(
      userId,
      list.filter((e) => e.id !== id)
    );
  },

  async getById(userId: string, id: string): Promise<Expense | null> {
    const list = await this.getExpenses(userId);
    return list.find((e) => e.id === id) ?? null;
  },
};
