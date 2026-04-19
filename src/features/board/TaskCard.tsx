import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import type { Task } from '../../types';
import { PriorityBadge, Tag } from '../../components/ui/Tag';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const updated = formatDistanceToNow(new Date(task.updatedAt), { addSuffix: true });

  return (
    <div
      className={styles.card}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Task: ${task.title}`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
    >
      <div className={styles.top}>
        <span className={styles.title}>{task.title}</span>
        <PriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className={styles.desc}>{task.description}</p>
      )}

      {task.tags.length > 0 && (
        <div className={styles.tags}>
          {task.tags.map((tag) => <Tag key={tag} label={tag} />)}
        </div>
      )}

      <div className={styles.footer}>
        <span className={styles.assignee}>
          {task.assignee ? `👤 ${task.assignee}` : <span className={styles.unassigned}>Unassigned</span>}
        </span>
        <span className={styles.time}>updated {updated}</span>
      </div>
    </div>
  );
}
