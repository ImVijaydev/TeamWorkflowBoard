import { useState, useCallback, useEffect } from 'react';
import type { Task, TaskFormData, Status } from '../types';
import { loadTasks, saveTasks, generateId } from '../utils/storage';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [migrated, setMigrated] = useState(false);

  useEffect(() => {
    const result = loadTasks();
    setTasks(result.tasks);
    setMigrated(result.migrated);
  }, []);

  useEffect(() => {
    if (tasks.length > 0 || migrated) {
      saveTasks(tasks);
    }
  }, [tasks, migrated]);

  const createTask = useCallback((data: TaskFormData): Task => {
    const now = new Date().toISOString();
    const task: Task = {
      id: generateId(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [task, ...prev]);
    return task;
  }, []);

  const updateTask = useCallback((id: string, data: Partial<TaskFormData>): void => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
      )
    );
  }, []);

  const deleteTask = useCallback((id: string): void => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const moveTask = useCallback((id: string, status: Status): void => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t
      )
    );
  }, []);

  const dismissMigration = useCallback(() => setMigrated(false), []);

  return { tasks, migrated, createTask, updateTask, deleteTask, moveTask, dismissMigration };
}
