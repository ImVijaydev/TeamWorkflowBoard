import { useState, useCallback, useEffect } from 'react';
import type { FilterState, Task, Priority, Status } from '../types';
import { PRIORITY_ORDER } from '../types';
import { filtersToParams, paramsToFilters } from '../utils/filters';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  statuses: [],
  priority: '',
  sortBy: 'createdAt',
  sortDir: 'desc',
};

export function useFilters(tasks: Task[]) {
  const [filters, setFilters] = useState<FilterState>(() => {
    const params = new URLSearchParams(window.location.search);
    return paramsToFilters(params);
  });

  useEffect(() => {
    const params = filtersToParams(filters);
    const newUrl = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }, [filters]);

  const setSearch = useCallback((search: string) => {
    setFilters((f) => ({ ...f, search }));
  }, []);

  const toggleStatus = useCallback((status: Status) => {
    setFilters((f) => {
      const has = f.statuses.includes(status);
      return {
        ...f,
        statuses: has ? f.statuses.filter((s) => s !== status) : [...f.statuses, status],
      };
    });
  }, []);

  const setPriority = useCallback((priority: Priority | '') => {
    setFilters((f) => ({ ...f, priority }));
  }, []);

  const setSort = useCallback((sortBy: FilterState['sortBy']) => {
    setFilters((f) => ({
      ...f,
      sortBy,
      sortDir: f.sortBy === sortBy && f.sortDir === 'desc' ? 'asc' : 'desc',
    }));
  }, []);

  const clearFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const hasActiveFilters =
    filters.search !== '' || filters.statuses.length > 0 || filters.priority !== '';

  const filteredTasks = tasks
    .filter((t) => {
      if (filters.statuses.length && !filters.statuses.includes(t.status)) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!t.title.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === 'priority') {
        cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      } else {
        cmp = new Date(a[filters.sortBy]).getTime() - new Date(b[filters.sortBy]).getTime();
      }
      return filters.sortDir === 'asc' ? cmp : -cmp;
    });

  return { filters, filteredTasks, hasActiveFilters, setSearch, toggleStatus, setPriority, setSort, clearFilters };
}
