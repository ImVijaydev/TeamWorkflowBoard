import React from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import type { Task, Status } from '../../types';
import { STATUSES } from '../../types';
import { BoardColumn } from './BoardColumn';
import styles from './Board.module.css';

interface BoardProps {
  tasks: Task[];
  onMoveTask: (id: string, status: Status) => void;
  onTaskClick: (task: Task) => void;
}

export function Board({ tasks, onMoveTask, onTaskClick }: BoardProps) {
  function handleDragEnd(result: DropResult) {
    if (!result.destination) return;
    const newStatus = result.destination.droppableId as Status;
    const taskId = result.draggableId;
    const task = tasks.find((t) => t.id === taskId);
    if (task && task.status !== newStatus) {
      onMoveTask(taskId, newStatus);
    }
  }

  const tasksByStatus = STATUSES.reduce<Record<Status, Task[]>>((acc, status) => {
    acc[status] = tasks.filter((t) => t.status === status);
    return acc;
  }, {} as Record<Status, Task[]>);

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className={styles.board}>
        {STATUSES.map((status) => (
          <BoardColumn
            key={status}
            status={status}
            tasks={tasksByStatus[status]}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
