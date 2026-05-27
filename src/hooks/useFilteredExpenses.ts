import { useMemo, useState } from 'react';
import type { Expense } from '../types';
import { getExpenseTitle } from '../utils/formatters';

export const useFilteredExpenses = (expenses: Expense[]) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [sortDesc, setSortDesc] = useState(true);

  const filtered = useMemo(() => {
    let result = [...expenses];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          getExpenseTitle(e).toLowerCase().includes(q) ||
          e.description?.toLowerCase().includes(q) ||
          e.category?.toLowerCase().includes(q)
      );
    }

    if (category) {
      result = result.filter((e) => e.category === category);
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date || a.createdAt || 0).getTime();
      const dateB = new Date(b.date || b.createdAt || 0).getTime();
      return sortDesc ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [expenses, search, category, sortDesc]);

  return {
    filtered,
    search,
    setSearch,
    category,
    setCategory,
    sortDesc,
    setSortDesc,
  };
};
