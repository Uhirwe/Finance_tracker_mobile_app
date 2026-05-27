import { useCallback, useState } from 'react';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { getErrorMessage } from '../utils/errors';
import { validateAmount, validateRequired } from '../utils/validation';
import { showAlert } from '../utils/alerts';

const initialDate = () => format(new Date(), 'yyyy-MM-dd');

export const useAddExpenseForm = () => {
  const { user } = useAuth();
  const { addExpense } = useExpenses();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('food');
  const [date, setDate] = useState(initialDate);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const resetForm = useCallback(() => {
    setTitle('');
    setAmount('');
    setDescription('');
    setCategory('food');
    setDate(initialDate());
    setErrors({});
  }, []);

  const handleSubmit = useCallback(async () => {
    const newErrors: Record<string, string> = {};
    const titleErr = validateRequired(title, 'Title');
    const amountErr = validateAmount(amount);
    const dateErr = validateRequired(date, 'Date');

    if (titleErr) newErrors.title = titleErr;
    if (amountErr) newErrors.amount = amountErr;
    if (dateErr) newErrors.date = dateErr;

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    if (!user) return;

    setLoading(true);
    try {
      await addExpense({
        title: title.trim(),
        name: title.trim(),
        amount: parseFloat(amount),
        description: description.trim(),
        category,
        date,
        userId: user.id,
      });
      showAlert('Success', 'Expense added successfully!');
      resetForm();
    } catch (err) {
      showAlert(
        'Error',
        getErrorMessage(err, 'Failed to add expense. Please try again.')
      );
    } finally {
      setLoading(false);
    }
  }, [title, amount, description, category, date, user, addExpense, resetForm]);

  return {
    title,
    setTitle,
    amount,
    setAmount,
    description,
    setDescription,
    category,
    setCategory,
    date,
    setDate,
    loading,
    errors,
    handleSubmit,
  };
};
