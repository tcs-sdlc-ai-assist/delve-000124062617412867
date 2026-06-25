import React from 'react';
import clsx from 'clsx';

export interface StatusBadgeProps {
  variant: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<StatusBadgeProps['variant'], string> = {
  success:
    'bg-success-light dark:bg-success-dark/20 text-success-foreground dark:text-green-300 border-success/30',
  warning:
    'bg-warning-light dark:bg-warning-dark/20 text-warning-foreground dark:text-amber-300 border-warning/30',
  error:
    'bg-error-light dark:bg-error-dark/20 text-error-foreground dark:text-red-300 border-error/30',
  info:
    'bg-info-light dark:bg-info-dark/20 text-info-foreground dark:text-blue-300 border-info/30',
  neutral:
    'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300/30 dark:border-gray-600/30',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  variant,
  children,
  className,
}) => {
  return (
    <span
      role="status"
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium border',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
};

export default StatusBadge;
