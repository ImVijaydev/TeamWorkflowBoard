import React, { useEffect } from 'react';
import styles from './Toast.module.css';

type ToastType = 'success' | 'info' | 'error';

interface ToastProps {
  message: string;
  type?: ToastType;
  onDismiss: () => void;
  duration?: number;
}

export function Toast({ message, type = 'info', onDismiss, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, duration);
    return () => clearTimeout(t);
  }, [onDismiss, duration]);

  return (
    <div className={[styles.toast, styles[type]].join(' ')} role="status" aria-live="polite">
      <span>{message}</span>
      <button className={styles.dismiss} onClick={onDismiss} aria-label="Dismiss">×</button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: { id: string; message: string; type?: ToastType }[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;
  return (
    <div className={styles.container}>
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  );
}
