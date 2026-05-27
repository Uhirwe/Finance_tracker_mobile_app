/** Normalizes unknown errors into user-friendly messages. */
export const getErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error ? error.message : fallback;
