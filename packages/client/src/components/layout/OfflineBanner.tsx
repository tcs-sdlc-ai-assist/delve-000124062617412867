import React from 'react';
import clsx from 'clsx';
import { useOfflineStatus } from '../../hooks/useOfflineStatus';

export const OfflineBanner: React.FC = () => {
  const { isOnline } = useOfflineStatus();

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className={clsx(
        'fixed top-0 left-0 right-0 z-50',
        'transition-all duration-300 ease-out',
        'motion-reduce:transition-none',
        isOnline
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100',
      )}
    >
      <div
        className={clsx(
          'flex items-center justify-center gap-2 px-4 py-2.5',
          'bg-warning-light dark:bg-warning-dark/80',
          'border-b border-warning/30 dark:border-warning/40',
          'text-warning-foreground dark:text-warning-light',
          'text-sm font-medium',
        )}
      >
        {/* Wifi-off icon */}
        <svg
          className="h-5 w-5 flex-shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.364 5.636a9 9 0 010 12.728M15.536 8.464a5 5 0 010 7.072M12 12v.01M8.464 8.464a5 5 0 000 7.072M5.636 5.636a9 9 0 000 12.728"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3l18 18"
          />
        </svg>
        <span>
          You&apos;re offline. Runs will be submitted when you reconnect.
        </span>
      </div>
    </div>
  );
};

export default OfflineBanner;
