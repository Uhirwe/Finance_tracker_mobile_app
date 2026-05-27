import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;
      if (status === 402) {
        error.message =
          'MockAPI subscription inactive. Use demo@abcd.com / demo123 or renew at mockapi.io.';
      } else {
        error.message =
          error.response.data?.message ||
          `Request failed (${status})`;
      }
    } else if (error.request) {
      error.message = 'Network error. Check your connection and try again.';
    }
    return Promise.reject(error);
  }
);
