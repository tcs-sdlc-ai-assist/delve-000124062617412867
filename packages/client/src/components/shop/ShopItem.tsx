import React from 'react';
import clsx from 'clsx';
import { Card } from '../shared/Card';

export interface ShopItemProps {
  name: string;
  description: string;
  price: number;
  icon?: React.ReactNode;
  canAfford: boolean;
  sold?: boolean;
  onClick: () => void;
}

export const ShopItem: React.FC<ShopItemProps> = ({
  name,
  description,
  price,
  icon,
  canAfford,
  sold = false,
  onClick,
}) => {
  const isDisabled = !canAfford || sold;

  return (
    <Card
      hoverable={!isDisabled}
      onClick={isDisabled ? undefined : onClick}
      className={clsx(
        'p-4 flex flex-col gap-3 relative',
        isDisabled && 'opacity-50 grayscale',
        sold && 'after:absolute after:inset-0 after:bg-surface/60 dark:after:bg-surface-dark/60 after:rounded-2xl after:flex after:items-center after:justify-center',
      )}
    >
      {/* Icon area */}
      <div
        className={clsx(
          'flex items-center justify-center h-16 rounded-xl',
          'bg-gradient-to-br from-primary-600/10 to-secondary-500/10',
          'dark:from-primary-600/20 dark:to-secondary-500/20',
        )}
      >
        {icon || (
          <svg
            className="h-8 w-8 text-primary-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        )}
      </div>

      {/* Name */}
      <h4 className="text-sm font-semibold text-foreground dark:text-foreground-dark truncate">
        {name}
      </h4>

      {/* Description */}
      <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark line-clamp-2 flex-1">
        {description}
      </p>

      {/* Price tag */}
      <div
        className={clsx(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg self-start',
          canAfford && !sold
            ? 'bg-warning/10 dark:bg-warning/20 text-warning-foreground dark:text-amber-300'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400',
        )}
      >
        {/* Coin icon */}
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" opacity="0.3" />
          <circle cx="12" cy="12" r="6" />
        </svg>
        <span className="text-sm font-bold tabular-nums">
          {sold ? 'Sold' : price}
        </span>
      </div>
    </Card>
  );
};

export default ShopItem;
