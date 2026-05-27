import { usersApi } from '../api/usersApi';
import { demoAuthService } from './demoAuthService';
import { storageService } from './storageService';
import type { User } from '../types';
import { getApiErrorMessage, isMockApiUnavailable } from '../utils/apiErrors';

export const authService = {
  async login(username: string, password: string): Promise<User> {
    try {
      const { data } = await usersApi.getByUsername(username.trim());

      if (!Array.isArray(data) || !data.length) {
        throw new Error('Invalid email or password. Please try again.');
      }

      const user = data[0];
      if (user.password !== password) {
        throw new Error('Invalid email or password. Please try again.');
      }

      const { password: _, ...safeUser } = user;
      await storageService.saveUser(safeUser as User);
      return safeUser as User;
    } catch (err) {
      if (isMockApiUnavailable(err)) {
        return demoAuthService.login(username, password);
      }
      throw new Error(getApiErrorMessage(err));
    }
  },

  async restoreSession(): Promise<User | null> {
    return storageService.getUser();
  },

  async logout(): Promise<void> {
    await storageService.removeUser();
  },
};
