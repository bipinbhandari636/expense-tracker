import { useMemo, useState } from 'react';

export default function useFilters(items, defaults = {}) {
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    type: 'All',
    min: '',
    max: '',
    from: '',
    to: '',
    ...defaults
  });

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const text = `${item.title} ${item.category} ${item.paymentMethod} ${item.notes}`.toLowerCase();
      const amount = Number(item.amount || 0);
      return (
        text.includes(filters.search.toLowerCase()) &&
        (filters.category === 'All' || item.category === filters.category) &&
        (filters.type === 'All' || item.type === filters.type) &&
        (!filters.min || amount >= Number(filters.min)) &&
        (!filters.max || amount <= Number(filters.max)) &&
        (!filters.from || item.date >= filters.from) &&
        (!filters.to || item.date <= filters.to)
      );
    });
  }, [items, filters]);

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const resetFilters = () => setFilters({ search: '', category: 'All', type: 'All', min: '', max: '', from: '', to: '' });

  return { filters, filtered, updateFilter, resetFilters };
}
