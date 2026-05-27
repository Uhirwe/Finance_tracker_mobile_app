const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email: string): string | null => {
  const trimmed = email.trim();
  if (!trimmed) return 'Email is required';
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address';
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) return 'Password is required';
  if (password.length < 4) return 'Password must be at least 4 characters';
  return null;
};

export const validateAmount = (amount: string): string | null => {
  if (!amount.trim()) return 'Amount is required';
  const num = parseFloat(amount);
  if (isNaN(num) || num <= 0) return 'Enter a valid amount greater than 0';
  if (num > 9999999) return 'Amount is too large';
  return null;
};

export const validateRequired = (value: string, field: string): string | null => {
  if (!value.trim()) return `${field} is required`;
  return null;
};
