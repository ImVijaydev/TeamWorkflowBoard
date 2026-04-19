import React, { useState, useEffect, useCallback } from 'react';
import { useTasks } from './hooks/useTasks';
import { useFilters } from './hooks/useFilters';
import { useToast } from './hooks/useToast';
import { Board } from './features/board/Board';
import { TaskModal } from './features/board/TaskModal';
import { FilterBar } from './features/filters/FilterBar';
import { Button } from './components/ui/Button';
import { ToastContainer } from './components/ui/Toast';
import type { Task, TaskFormData } from './types';
import styles from './App.module.css';

export default function App() {
  const { tasks, migrated, createTask, updateTask, deleteTask, moveTask, dismissMigration } =
    useTasks();
  const { filters, filteredTasks, hasActiveFilters, setSearch, toggleStatus, setPriority, setSort, clearFilters } =
    useFilters(tasks);
  const { toasts, addToast, dismissToast } = useToast();

  const [showCreate, setShowCreate] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    if (migrated) {
      addToast('Data updated to latest version.', 'info');
      dismissMigration();
    }
  }, [migrated, addToast, dismissMigration]);

  const handleCreate = useCallback(
    (data: TaskFormData) => {
      createTask(data);
      addToast('Task created.', 'success');
    },
    [createTask, addToast]
  );

  const handleUpdate = useCallback(
    (data: TaskFormData) => {
      if (!editingTask) return;
      updateTask(editingTask.id, data);
      addToast('Task saved.', 'success');
    },
    [editingTask, updateTask, addToast]
  );

  const handleDelete = useCallback(
    (id: string) => {
      deleteTask(id);
      addToast('Task deleted.', 'error');
    },
    [deleteTask, addToast]
  );

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.logo}>Team Workflow Board</h1>
          <span className={styles.taskCount}>
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </span>
        </div>
        <Button variant="primary" size="md" onClick={() => setShowCreate(true)}>
          + New task
        </Button>
      </header>

      <FilterBar
        filters={filters}
        hasActiveFilters={hasActiveFilters}
        onSearch={setSearch}
        onToggleStatus={toggleStatus}
        onSetPriority={setPriority}
        onSetSort={setSort}
        onClear={clearFilters}
      />

      {hasActiveFilters && filteredTasks.length === 0 && (
        <div className={styles.emptyFiltered}>
          <p>No tasks match your filters.</p>
          <Button variant="secondary" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      )}

      {!hasActiveFilters && tasks.length === 0 && (
        <div className={styles.emptyBoard}>
          <p className={styles.emptyTitle}>No tasks yet</p>
          <p className={styles.emptySubtitle}>Create your first task to get started.</p>
          <Button variant="primary" onClick={() => setShowCreate(true)}>
            + New task
          </Button>
        </div>
      )}

      {(tasks.length > 0 || hasActiveFilters) && (
        <Board
          tasks={filteredTasks}
          onMoveTask={moveTask}
          onTaskClick={setEditingTask}
        />
      )}

      <TaskModal
        mode="create"
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        onSubmit={handleCreate}
      />

      {editingTask && (
        <TaskModal
          mode="edit"
          task={editingTask}
          isOpen={true}
          onClose={() => setEditingTask(null)}
          onSubmit={handleUpdate}
          onDelete={handleDelete}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
