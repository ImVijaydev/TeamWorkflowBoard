import type { Task } from '../types';

const STORAGE_KEY = 'twb_tasks';
const SCHEMA_VERSION = 2;

interface StoredData {
  schemaVersion: number;
  tasks: Task[];
}

// v1 shape — no tags field
interface StoredDataV1 {
  schemaVersion: 1;
  tasks: Omit<Task, 'tags'>[];
}

function migrate(raw: StoredDataV1): { data: StoredData; migrated: boolean } {
  if (raw.schemaVersion === 1) {
    return {
      data: {
        schemaVersion: SCHEMA_VERSION,
        tasks: raw.tasks.map((t) => ({ ...t, tags: [] })),
      },
      migrated: true,
    };
  }
  return { data: raw as unknown as StoredData, migrated: false };
}

export function loadTasks(): { tasks: Task[]; migrated: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { tasks: [], migrated: false };

    const parsed = JSON.parse(raw) as StoredDataV1 | StoredData;

    if (!parsed.schemaVersion || parsed.schemaVersion < SCHEMA_VERSION) {
      const { data, migrated } = migrate(parsed as StoredDataV1);
      saveTasks(data.tasks);
      return { tasks: data.tasks, migrated };
    }

    return { tasks: (parsed as StoredData).tasks, migrated: false };
  } catch {
    return { tasks: [], migrated: false };
  }
}

export function saveTasks(tasks: Task[]): void {
  const data: StoredData = { schemaVersion: SCHEMA_VERSION, tasks };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
