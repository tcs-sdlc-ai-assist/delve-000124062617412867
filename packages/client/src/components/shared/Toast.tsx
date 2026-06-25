import React from 'react';
import clsx from 'clsx';
import type { ToastType } from '../../types/ui';

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  onClose: (id: string) => void;
}

const typeClasses: Record<ToastType, string> = {
  success:
    'bg-success-light dark:bg-success-dark/20 border-success text-success-foreground dark:text-green-300',
  error:
    'bg-error-light dark:bg-error-dark/20 border-error text-error-foreground dark:text-red-300',
  info:
    'bg-info-light dark:bg-info-dark/20 border-info text-info-foreground dark:text-blue-300',
  warning:
    'bg-warning-light dark:bg-warning-dark/20 border-warning text-warning-foreground dark:text-amber-300',
};

const iconPaths: Record<ToastType, string> = {
  success: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  error: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
  info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  warning: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
};

export const Toast: React.FC<ToastProps> = ({ id, type, message, onClose }) => {
  return (
    <div
      className={clsx(
        'flex items-start gap-3 px-4 py-3 rounded-xl shadow-soft-lg border',
        'animate-slide-in-right motion-reduce:animate-none',
        'min-w-[280px] max-w-sm',
        typeClasses[type],
      )}
      role="status"
    >
      <svg
        className="h-5 w-5 flex-shrink-0 mt-0.5"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d={iconPaths[type]} />
      </svg>
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        type="button"
        onClick={() => onClose(id)}
        className={clsx(
          'flex-shrink-0 p-0.5 rounded-md',
          'hover:bg-black/10 dark:hover:bg-white/10',
          'transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
        )}
        aria-label="Dismiss notification"
      >
        <svg
          className="h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default Toast;
