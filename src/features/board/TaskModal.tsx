import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { TaskForm } from '../tasks/TaskForm';
import { Button } from '../../components/ui/Button';
import type { Task, TaskFormData } from '../../types';
import styles from './TaskModal.module.css';

interface CreateModalProps {
  mode: 'create';
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
}

interface EditModalProps {
  mode: 'edit';
  task: Task;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
  onDelete: (id: string) => void;
}

type TaskModalProps = CreateModalProps | EditModalProps;

export function TaskModal(props: TaskModalProps) {
  const { isOpen, onClose, onSubmit, mode } = props;
  const [confirmDelete, setConfirmDelete] = useState(false);

  function handleClose() {
    setConfirmDelete(false);
    onClose();
  }

  function handleSubmit(data: TaskFormData) {
    onSubmit(data);
    handleClose();
  }

  function handleDelete() {
    if (mode === 'edit') {
      (props as EditModalProps).onDelete((props as EditModalProps).task.id);
      handleClose();
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={mode === 'create' ? 'New task' : 'Edit task'}
      size="md"
    >
      <TaskForm
        initial={mode === 'edit' ? (props as EditModalProps).task : undefined}
        onSubmit={handleSubmit}
        onCancel={handleClose}
      />

      {mode === 'edit' && (
        <div className={styles.deleteSection}>
          {!confirmDelete ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmDelete(true)}
            >
              Delete task
            </Button>
          ) : (
            <div className={styles.confirmRow}>
              <span className={styles.confirmText}>Are you sure?</span>
              <Button variant="destructive" size="sm" onClick={handleDelete}>
                Yes, delete
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
