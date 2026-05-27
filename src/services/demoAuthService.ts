import { DEMO_USERS } from '../constants/demoData';
import { storageService } from './storageService';
import type { User } from '../types';

export const demoAuthService = {
  async login(username: string, password: string): Promise<User> {
    const match = DEMO_USERS.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (!match || match.password !== password) {
      throw new Error(
        'Invalid email or password. Try demo@abcd.com / demo123 while MockAPI is inactive.'
      );
    }

    const { password: _, ...safeUser } = match;
    await storageService.saveUser({ ...safeUser, isDemoMode: true } as User);
    return safeUser as User;
  },
};
