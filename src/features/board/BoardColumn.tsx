import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import type { Task, Status } from '../../types';
import { TaskCard } from './TaskCard';
import styles from './BoardColumn.module.css';

const STATUS_COLORS: Record<Status, string> = {
  'Backlog': '#6b7280',
  'In Progress': '#3b6ef8',
  'Done': '#16a34a',
};

interface BoardColumnProps {
  status: Status;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function BoardColumn({ status, tasks, onTaskClick }: BoardColumnProps) {
  const color = STATUS_COLORS[status];

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.dot} style={{ background: color }} />
          <h2 className={styles.title}>{status}</h2>
          <span className={styles.count}>{tasks.length}</span>
        </div>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={[
              styles.list,
              snapshot.isDraggingOver ? styles.draggingOver : '',
            ].join(' ')}
          >
            {tasks.length === 0 && (
              <div className={styles.empty}>No tasks here</div>
            )}

            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(dragProvided, dragSnapshot) => (
                  <div
                    ref={dragProvided.innerRef}
                    {...dragProvided.draggableProps}
                    {...dragProvided.dragHandleProps}
                    className={dragSnapshot.isDragging ? styles.dragging : ''}
                  >
                    <TaskCard task={task} onClick={() => onTaskClick(task)} />
                  </div>
                )}
              </Draggable>
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
