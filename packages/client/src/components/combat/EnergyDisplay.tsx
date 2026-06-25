import React from 'react';
import clsx from 'clsx';

export interface EnergyDisplayProps {
  current: number;
  max: number;
  className?: string;
}

export const EnergyDisplay: React.FC<EnergyDisplayProps> = ({
  current,
  max,
  className,
}) => {
  const isFull = current === max;

  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2 px-3 py-2 rounded-xl',
        'bg-surface dark:bg-surface-dark border border-border dark:border-border-dark',
        'shadow-soft-md',
        isFull && 'animate-pulse-glow motion-reduce:animate-none',
        className,
      )}
      aria-label={`Energy: ${current} of ${max}`}
      role="status"
    >
      <svg
        className={clsx(
          'w-6 h-6',
          isFull ? 'text-amber-400' : 'text-amber-500/60',
          'transition-colors duration-200',
        )}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
      </svg>
      <span
        className={clsx(
          'text-lg font-bold tabular-nums',
          isFull
            ? 'text-amber-400'
            : 'text-foreground dark:text-foreground-dark',
        )}
      >
        {current}/{max}
      </span>
    </div>
  );
};

export default EnergyDisplay;
