import React from 'react';
import clsx from 'clsx';
import type { IntentType } from '../../types/game';

export interface IntentIconProps {
  type: IntentType;
  value: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses: Record<NonNullable<IntentIconProps['size']>, string> = {
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

const intentLabels: Record<IntentType, string> = {
  attack: 'Attack',
  defend: 'Defend',
  buff: 'Buff',
  debuff: 'Debuff',
  unknown: 'Unknown',
};

const intentColors: Record<IntentType, string> = {
  attack: 'text-red-400',
  defend: 'text-blue-400',
  buff: 'text-amber-400',
  debuff: 'text-purple-400',
  unknown: 'text-gray-400',
};

export const IntentIcon: React.FC<IntentIconProps> = ({
  type,
  value,
  size = 'md',
  className,
}) => {
  const label = `${intentLabels[type]}${value > 0 ? ` for ${value}` : ''}`;

  return (
    <div
      className={clsx('inline-flex flex-col items-center gap-0.5', className)}
      aria-label={label}
      role="img"
    >
      <svg
        className={clsx(sizeClasses[size], intentColors[type])}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {type === 'attack' && (
          <>
            <path d="M14.5 3.5L20.5 9.5L9.5 20.5L3.5 14.5L14.5 3.5Z" />
            <path d="M14.5 3.5L17 1L23 7L20.5 9.5" />
            <path d="M6 18L1 23" />
            <path d="M3.5 14.5L1 17" />
          </>
        )}
        {type === 'defend' && (
          <path d="M12 2L3 7V12C3 17.25 6.75 21.5 12 23C17.25 21.5 21 17.25 21 12V7L12 2Z" />
        )}
        {type === 'buff' && (
          <>
            <path d="M12 19V5" />
            <path d="M5 12L12 5L19 12" />
          </>
        )}
        {type === 'debuff' && (
          <>
            <path d="M12 5V19" />
            <path d="M5 12L12 19L19 12" />
          </>
        )}
        {type === 'unknown' && (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9A3 3 0 0115 10.5C15 12 12 13 12 13" />
            <circle cx="12" cy="17" r="0.5" fill="currentColor" />
          </>
        )}
      </svg>
      {value > 0 && (
        <span
          className={clsx(
            'text-xs font-bold',
            intentColors[type],
          )}
        >
          {value}
        </span>
      )}
    </div>
  );
};

export default IntentIcon;
