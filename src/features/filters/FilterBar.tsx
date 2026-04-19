import React from 'react';
import type { FilterState } from '../../types';
import { STATUSES, PRIORITIES } from '../../types';
import { Button } from '../../components/ui/Button';
import styles from './FilterBar.module.css';

interface FilterBarProps {
  filters: FilterState;
  hasActiveFilters: boolean;
  onSearch: (val: string) => void;
  onToggleStatus: (s: FilterState['statuses'][number]) => void;
  onSetPriority: (p: FilterState['priority']) => void;
  onSetSort: (s: FilterState['sortBy']) => void;
  onClear: () => void;
}

export function FilterBar({
  filters,
  hasActiveFilters,
  onSearch,
  onToggleStatus,
  onSetPriority,
  onSetSort,
  onClear,
}: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <input
        type="search"
        className={styles.search}
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search tasks"
      />

      <div className={styles.group}>
        <span className={styles.groupLabel}>Status:</span>
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            className={[styles.chip, filters.statuses.includes(s) ? styles.active : ''].join(' ')}
            onClick={() => onToggleStatus(s)}
            aria-pressed={filters.statuses.includes(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className={styles.group}>
        <span className={styles.groupLabel}>Priority:</span>
        {PRIORITIES.map((p) => (
          <button
            key={p}
            type="button"
            className={[styles.chip, filters.priority === p ? styles.active : ''].join(' ')}
            onClick={() => onSetPriority(filters.priority === p ? '' : p)}
            aria-pressed={filters.priority === p}
          >
            {p}
          </button>
        ))}
      </div>

      <div className={styles.group}>
        <span className={styles.groupLabel}>Sort:</span>
        {(['createdAt', 'updatedAt', 'priority'] as const).map((key) => {
          const labels: Record<string, string> = {
            createdAt: 'Created',
            updatedAt: 'Updated',
            priority: 'Priority',
          };
          const isActive = filters.sortBy === key;
          return (
            <button
              key={key}
              type="button"
              className={[styles.chip, isActive ? styles.active : ''].join(' ')}
              onClick={() => onSetSort(key)}
            >
              {labels[key]} {isActive ? (filters.sortDir === 'asc' ? '↑' : '↓') : ''}
            </button>
          );
        })}
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
