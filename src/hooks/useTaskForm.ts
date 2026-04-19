import { useState, useCallback } from 'react';
import type { Task, TaskFormData } from '../types';

type Errors = Partial<Record<keyof TaskFormData, string>>;

const EMPTY_FORM: TaskFormData = {
  title: '',
  description: '',
  status: 'Backlog',
  priority: 'Medium',
  assignee: '',
  tags: [],
};

function validate(data: TaskFormData): Errors {
  const errors: Errors = {};
  if (!data.title.trim()) errors.title = 'Title is required.';
  if (data.title.trim().length > 100) errors.title = 'Title must be 100 characters or fewer.';
  return errors;
}

export function useTaskForm(initial?: Task) {
  const [form, setForm] = useState<TaskFormData>(
    initial
      ? { title: initial.title, description: initial.description, status: initial.status,
          priority: initial.priority, assignee: initial.assignee, tags: initial.tags }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState<Errors>({});
  const [isDirty, setIsDirty] = useState(false);

  const setField = useCallback(<K extends keyof TaskFormData>(key: K, value: TaskFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setIsDirty(true);
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }, []);

  const submit = useCallback(
    (onSuccess: (data: TaskFormData) => void) => {
      const errs = validate(form);
      if (Object.keys(errs).length) {
        setErrors(errs);
        return;
      }
      onSuccess(form);
      setIsDirty(false);
    },
    [form]
  );

  const reset = useCallback(() => {
    setForm(EMPTY_FORM);
    setErrors({});
    setIsDirty(false);
  }, []);

  return { form, errors, isDirty, setField, submit, reset };
}
