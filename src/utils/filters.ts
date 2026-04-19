import type { FilterState, Priority, Status } from '../types';
import { STATUSES, PRIORITIES } from '../types';

export function filtersToParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.search) params.set('q', filters.search);
  if (filters.statuses.length) params.set('status', filters.statuses.join(','));
  if (filters.priority) params.set('priority', filters.priority);
  if (filters.sortBy !== 'createdAt') params.set('sort', filters.sortBy);
  if (filters.sortDir !== 'desc') params.set('dir', filters.sortDir);
  return params;
}

export function paramsToFilters(params: URLSearchParams): FilterState {
  const rawStatuses = params.get('status')?.split(',') ?? [];
  const statuses = rawStatuses.filter((s): s is Status => STATUSES.includes(s as Status));
  const priority = params.get('priority');
  const sortBy = params.get('sort');
  const sortDir = params.get('dir');

  return {
    search: params.get('q') ?? '',
    statuses,
    priority: PRIORITIES.includes(priority as Priority) ? (priority as Priority) : '',
    sortBy: (sortBy === 'updatedAt' || sortBy === 'priority') ? sortBy : 'createdAt',
    sortDir: sortDir === 'asc' ? 'asc' : 'desc',
  };
}
