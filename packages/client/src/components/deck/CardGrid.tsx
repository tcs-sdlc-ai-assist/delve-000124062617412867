import React from 'react';
import clsx from 'clsx';
import type { CardDef } from '../../types/game';
import { Card } from '../shared/Card';
import { StatusBadge } from '../shared/StatusBadge';

export interface CardGridProps {
  cards: CardDef[];
  onCardClick?: (card: CardDef) => void;
  selectedCardId?: string;
}

const typeColors: Record<CardDef['type'], string> = {
  attack: 'error',
  skill: 'info',
  power: 'success',
} as const;

const typeBadgeVariant: Record<CardDef['type'], 'error' | 'info' | 'success'> = {
  attack: 'error',
  skill: 'info',
  power: 'success',
};

const typeIcons: Record<CardDef['type'], React.ReactNode> = {
  attack: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  skill: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  power: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
};

export const CardGrid: React.FC<CardGridProps> = ({
  cards,
  onCardClick,
  selectedCardId,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const isSelected = selectedCardId === card.id;

        return (
          <Card
            key={card.id}
            hoverable={!!onCardClick}
            onClick={onCardClick ? () => onCardClick(card) : undefined}
            className={clsx(
              'p-4 flex flex-col gap-2',
              isSelected &&
                'ring-2 ring-primary-500 shadow-glow border-primary-400',
            )}
          >
            {/* Header: cost + name */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={clsx(
                    'flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-lg text-sm font-bold',
                    'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300',
                  )}
                >
                  {card.cost}
                </span>
                <span className="text-sm font-semibold text-foreground dark:text-foreground-dark truncate">
                  {card.name}
                </span>
              </div>
              {card.upgraded && (
                <span className="flex-shrink-0 text-xs font-medium text-success dark:text-green-400">
                  +
                </span>
              )}
            </div>

            {/* Type badge */}
            <div className="flex items-center gap-1.5">
              <StatusBadge variant={typeBadgeVariant[card.type]} className="text-xs py-0.5 px-2">
                <span className="flex items-center gap-1">
                  {typeIcons[card.type]}
                  {card.type.charAt(0).toUpperCase() + card.type.slice(1)}
                </span>
              </StatusBadge>
            </div>

            {/* Description */}
            <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark line-clamp-2 flex-1">
              {card.description}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-3 text-xs text-foreground-muted dark:text-foreground-muted-dark">
              {card.damage !== undefined && card.damage > 0 && (
                <span className="flex items-center gap-1 text-error-foreground dark:text-red-400">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {card.damage}
                </span>
              )}
              {card.block !== undefined && card.block > 0 && (
                <span className="flex items-center gap-1 text-info-foreground dark:text-blue-400">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  {card.block}
                </span>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default CardGrid;
