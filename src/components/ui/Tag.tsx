import React from 'react';
import styles from './Tag.module.css';

interface TagProps {
  label: string;
  onRemove?: () => void;
}

export function Tag({ label, onRemove }: TagProps) {
  return (
    <span className={styles.tag}>
      {label}
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          onClick={onRemove}
          aria-label={`Remove tag ${label}`}
        >
          ×
        </button>
      )}
    </span>
  );
}

interface PriorityBadgeProps {
  priority: 'Low' | 'Medium' | 'High';
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={[styles.badge, styles[priority.toLowerCase()]].join(' ')}>
      {priority}
    </span>
  );
}
