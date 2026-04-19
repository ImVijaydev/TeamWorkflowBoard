import React, { useState } from 'react';
import { useTaskForm } from '../../hooks/useTaskForm';
import { Button } from '../../components/ui/Button';
import { TextInput, TextArea } from '../../components/ui/TextInput';
import { Select } from '../../components/ui/Select';
import { Tag } from '../../components/ui/Tag';
import type { Task, TaskFormData } from '../../types';
import { STATUSES, PRIORITIES } from '../../types';
import styles from './TaskForm.module.css';

interface TaskFormProps {
  initial?: Task;
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
}

export function TaskForm({ initial, onSubmit, onCancel }: TaskFormProps) {
  const { form, errors, isDirty, setField, submit } = useTaskForm(initial);
  const [tagInput, setTagInput] = useState('');

  function handleCancel() {
    if (isDirty && !window.confirm('You have unsaved changes. Discard them?')) return;
    onCancel();
  }

  function addTag() {
    const val = tagInput.trim();
    if (val && !form.tags.includes(val)) {
      setField('tags', [...form.tags, val]);
    }
    setTagInput('');
  }

  function handleTagKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') { e.preventDefault(); addTag(); }
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => { e.preventDefault(); submit(onSubmit); }}
      noValidate
    >
      <TextInput
        label="Title *"
        value={form.title}
        onChange={(e) => setField('title', e.target.value)}
        error={errors.title}
        placeholder="Short task title"
        autoFocus
      />

      <TextArea
        label="Description"
        value={form.description}
        onChange={(e) => setField('description', e.target.value)}
        placeholder="What needs to be done?"
        rows={4}
      />

      <div className={styles.row}>
        <Select
          label="Status"
          value={form.status}
          onChange={(e) => setField('status', e.target.value as Task['status'])}
          options={STATUSES.map((s) => ({ value: s, label: s }))}
        />
        <Select
          label="Priority"
          value={form.priority}
          onChange={(e) => setField('priority', e.target.value as Task['priority'])}
          options={PRIORITIES.map((p) => ({ value: p, label: p }))}
        />
      </div>

      <TextInput
        label="Assignee"
        value={form.assignee}
        onChange={(e) => setField('assignee', e.target.value)}
        placeholder="Name or email"
      />

      <div className={styles.tagSection}>
        <label className={styles.tagLabel}>Tags</label>
        <div className={styles.tagInput}>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKey}
            placeholder="Type a tag and press Enter"
            className={styles.tagTextInput}
          />
          <Button type="button" variant="secondary" size="sm" onClick={addTag}>Add</Button>
        </div>
        {form.tags.length > 0 && (
          <div className={styles.tags}>
            {form.tags.map((tag) => (
              <Tag
                key={tag}
                label={tag}
                onRemove={() => setField('tags', form.tags.filter((t) => t !== tag))}
              />
            ))}
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={handleCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          {initial ? 'Save changes' : 'Create task'}
        </Button>
      </div>
    </form>
  );
}
