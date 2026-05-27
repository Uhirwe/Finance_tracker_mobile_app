import { expensesApi } from '../api/expensesApi';
import { demoStorageService } from './demoStorageService';
import { storageService } from './storageService';
import type { CreateExpensePayload, Expense } from '../types';
import { isMockApiUnavailable } from '../utils/apiErrors';

const useLocalStore = async (userId: string) => {
  const user = await storageService.getUser();
  return user?.isDemoMode === true || user?.id.startsWith('demo-');
};

export const expenseService = {
  async fetchAll(userId?: string): Promise<Expense[]> {
    if (userId && (await useLocalStore(userId))) {
      return demoStorageService.getExpenses(userId);
    }

    try {
      const { data } = userId
        ? await expensesApi.getByUserId(userId)
        : await expensesApi.getAll();
      const list = Array.isArray(data) ? data : [];
      await storageService.cacheExpenses(list);
      return list;
    } catch (err) {
      if (userId && isMockApiUnavailable(err)) {
        return demoStorageService.getExpenses(userId);
      }
      const cached = await storageService.getCachedExpenses();
      if (cached) return cached;
      throw new Error('Unable to load expenses. Please check your connection.');
    }
  },

  async fetchById(id: string, userId?: string): Promise<Expense> {
    if (userId && (await useLocalStore(userId))) {
      const local = await demoStorageService.getById(userId, id);
      if (local) return local;
      throw new Error('Expense not found');
    }

    try {
      const { data } = await expensesApi.getById(id);
      return data;
    } catch (err) {
      if (userId && isMockApiUnavailable(err)) {
        const local = await demoStorageService.getById(userId, id);
        if (local) return local;
      }
      throw err;
    }
  },

  async create(payload: CreateExpensePayload): Promise<Expense> {
    if (await useLocalStore(payload.userId)) {
      return demoStorageService.addExpense(payload.userId, payload);
    }

    try {
      const { data } = await expensesApi.create(payload);
      return data;
    } catch (err) {
      if (isMockApiUnavailable(err)) {
        return demoStorageService.addExpense(payload.userId, payload);
      }
      throw err;
    }
  },

  async remove(id: string, userId?: string): Promise<void> {
    if (userId && (await useLocalStore(userId))) {
      await demoStorageService.removeExpense(userId, id);
      return;
    }

    try {
      await expensesApi.delete(id);
    } catch (err) {
      if (userId && isMockApiUnavailable(err)) {
        await demoStorageService.removeExpense(userId, id);
        return;
      }
      throw err;
    }
  },
};
