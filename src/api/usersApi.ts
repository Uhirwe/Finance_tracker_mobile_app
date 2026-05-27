import { apiClient } from './client';
import type { User } from '../types';

export const usersApi = {
  getAll: () => apiClient.get<User[]>('/users'),
  getByUsername: (username: string) =>
    apiClient.get<User[]>('/users', { params: { username } }),
};
