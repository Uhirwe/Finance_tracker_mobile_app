import { apiClient } from './client';
import type { CreateExpensePayload, Expense } from '../types';

export const expensesApi = {
  getAll: () => apiClient.get<Expense[]>('/expenses'),
  getById: (id: string) => apiClient.get<Expense>(`/expenses/${id}`),
  getByUserId: (userId: string) =>
    apiClient.get<Expense[]>('/expenses', { params: { userId } }),
  create: (payload: CreateExpensePayload) =>
    apiClient.post<Expense>('/expenses', payload),
  delete: (id: string) => apiClient.delete(`/expenses/${id}`),
};
