import { useCallback, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errors';
import { validateEmail, validatePassword } from '../utils/validation';

export interface LoginErrors {
  username?: string;
  password?: string;
  general?: string;
}

export const useLogin = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleLogin = useCallback(async () => {
    const emailError = validateEmail(username);
    const passError = validatePassword(password);

    if (emailError || passError) {
      setErrors({
        username: emailError ?? undefined,
        password: passError ?? undefined,
      });
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await login(username.trim(), password);
    } catch (err) {
      setErrors({
        general: getErrorMessage(err, 'Login failed. Please try again.'),
      });
    } finally {
      setLoading(false);
    }
  }, [username, password, login]);

  return {
    username,
    setUsername,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    loading,
    errors,
    handleLogin,
  };
};
