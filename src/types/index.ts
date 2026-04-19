export type Status = 'Backlog' | 'In Progress' | 'Done';
export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee: string;
  tags: string[];
}

export interface FilterState {
  search: string;
  statuses: Status[];
  priority: Priority | '';
  sortBy: 'createdAt' | 'updatedAt' | 'priority';
  sortDir: 'asc' | 'desc';
}

export const STATUSES: Status[] = ['Backlog', 'In Progress', 'Done'];
export const PRIORITIES: Priority[] = ['Low', 'Medium', 'High'];
export const PRIORITY_ORDER: Record<Priority, number> = { Low: 0, Medium: 1, High: 2 };
