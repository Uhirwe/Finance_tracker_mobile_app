import type { User } from '../types';

export const getDisplayName = (user: User | null): string => {
  if (!user) return 'User';
  return user.name || user.username?.split('@')[0] || 'User';
};
