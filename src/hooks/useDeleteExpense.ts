import { useCallback, useState } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { getErrorMessage } from '../utils/errors';
import { showAlert } from '../utils/alerts';

interface Options {
  onSuccess?: () => void;
}

/** Reusable delete flow with confirmation modal state. */
export const useDeleteExpense = (options?: Options) => {
  const { deleteExpense } = useExpenses();
  const [targetId, setTargetId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const requestDelete = useCallback((id: string) => setTargetId(id), []);
  const cancelDelete = useCallback(() => setTargetId(null), []);

  const confirmDelete = useCallback(async () => {
    if (!targetId) return;

    setDeleting(true);
    try {
      await deleteExpense(targetId);
      showAlert('Deleted', 'Expense removed successfully.');
      options?.onSuccess?.();
    } catch (err) {
      showAlert('Error', getErrorMessage(err, 'Failed to delete expense.'));
    } finally {
      setDeleting(false);
      setTargetId(null);
    }
  }, [targetId, deleteExpense, options]);

  return {
    targetId,
    isModalVisible: !!targetId,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
};
