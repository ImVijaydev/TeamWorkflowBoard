import { describe, it, expect, beforeEach } from 'vitest';
import { loadTasks, saveTasks } from '../utils/storage';

beforeEach(() => {
  localStorage.clear();
});

describe('loadTasks', () => {
  it('returns empty array when storage is empty', () => {
    const { tasks, migrated } = loadTasks();
    expect(tasks).toEqual([]);
    expect(migrated).toBe(false);
  });

  it('loads tasks normally when schema version matches', () => {
    const task = {
      id: '1', title: 'Test', description: '', status: 'Backlog' as const,
      priority: 'Low' as const, assignee: '', tags: [],
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    saveTasks([task]);
    const { tasks, migrated } = loadTasks();
    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('Test');
    expect(migrated).toBe(false);
  });

  it('migrates v1 data (no tags field) to v2', () => {
    // manually write v1 data
    const v1Data = {
      schemaVersion: 1,
      tasks: [{
        id: '1', title: 'Old task', description: '', status: 'Backlog',
        priority: 'Low', assignee: '',
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      }],
    };
    localStorage.setItem('twb_tasks', JSON.stringify(v1Data));

    const { tasks, migrated } = loadTasks();
    expect(migrated).toBe(true);
    expect(tasks[0].tags).toEqual([]);
  });
});
