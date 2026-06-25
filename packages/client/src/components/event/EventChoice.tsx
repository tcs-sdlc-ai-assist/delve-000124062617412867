import React from 'react';
import clsx from 'clsx';

export interface EventChoiceProps {
  index: number;
  text: string;
  outcomeHint?: string;
  disabled?: boolean;
  onClick: () => void;
}

export const EventChoice: React.FC<EventChoiceProps> = ({
  index,
  text,
  outcomeHint,
  disabled = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
        'motion-reduce:transition-none motion-reduce:transform-none',
        disabled
          ? 'opacity-50 cursor-not-allowed border-border dark:border-border-dark bg-surface dark:bg-surface-dark'
          : clsx(
              'border-border dark:border-border-dark bg-surface dark:bg-surface-dark',
              'hover:border-primary-400 dark:hover:border-primary-400',
              'hover:bg-primary-50 dark:hover:bg-primary-950/40',
              'hover:shadow-soft-md hover:-translate-y-0.5',
              'active:translate-y-0',
            ),
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={clsx(
            'flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-lg text-sm font-bold',
            'bg-gradient-to-br from-primary-600 to-secondary-500 text-white',
          )}
        >
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground dark:text-foreground-dark">
            {text}
          </p>
          {outcomeHint && (
            <p className="mt-1 text-xs text-foreground-muted dark:text-foreground-muted-dark italic">
              {outcomeHint}
            </p>
          )}
        </div>
        <svg
          className="flex-shrink-0 h-5 w-5 text-foreground-muted dark:text-foreground-muted-dark mt-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
};

export default EventChoice;
