import axios from 'axios';

export const isAxiosError = axios.isAxiosError;

export const isMockApiUnavailable = (error: unknown): boolean => {
  if (!isAxiosError(error)) return false;
  const status = error.response?.status;
  return status === 402 || status === 403 || status === 404;
};

export const getApiErrorMessage = (error: unknown): string => {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 402) {
      return (
        'MockAPI subscription is inactive (402). ' +
        'Use demo login: demo@abcd.com / demo123 — or activate your project at mockapi.io.'
      );
    }
    if (status === 401 || status === 403) {
      return 'API access denied. Check your MockAPI project settings.';
    }
    if (error.response?.data && typeof error.response.data === 'string') {
      return error.response.data;
    }
    if (error.message) return error.message;
  }
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
};
