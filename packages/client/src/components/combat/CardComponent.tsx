import React from 'react';
import clsx from 'clsx';
import type { CardDef, CardType } from '../../types/game';
import { Tooltip } from '../shared/Tooltip';

export interface CardComponentProps {
  card: CardDef;
  index: number;
  selected?: boolean;
  disabled?: boolean;
  playable?: boolean;
  onPlay?: (index: number) => void;
  onSelect?: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

const typeColors: Record<CardType, { border: string; bg: string; badge: string }> = {
  attack: {
    border: 'border-red-500/50',
    bg: 'from-red-900/30 to-red-800/10',
    badge: 'bg-red-500 text-white',
  },
  skill: {
    border: 'border-blue-500/50',
    bg: 'from-blue-900/30 to-blue-800/10',
    badge: 'bg-blue-500 text-white',
  },
  power: {
    border: 'border-amber-500/50',
    bg: 'from-amber-900/30 to-amber-800/10',
    badge: 'bg-amber-500 text-white',
  },
};

export const CardComponent: React.FC<CardComponentProps> = ({
  card,
  index,
  selected = false,
  disabled = false,
  playable = true,
  onPlay,
  onSelect,
  className,
  style,
}) => {
  const colors = typeColors[card.type];
  const isInteractive = !disabled && playable;

  const handleClick = () => {
    if (!isInteractive) return;
    if (onSelect) {
      onSelect(index);
    } else if (onPlay) {
      onPlay(index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const ariaLabel = [
    card.name,
    `${card.type} card`,
    `Cost: ${card.cost}`,
    card.damage !== undefined ? `Damage: ${card.damage}` : '',
    card.block !== undefined ? `Block: ${card.block}` : '',
    card.description,
    card.upgraded ? 'Upgraded' : '',
    disabled ? 'Cannot be played' : '',
  ]
    .filter(Boolean)
    .join('. ');

  return (
    <Tooltip content={card.description}>
      <div
        role="button"
        tabIndex={isInteractive ? 0 : -1}
        aria-label={ariaLabel}
        aria-disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        style={style}
        className={clsx(
          'relative w-32 h-44 rounded-xl border-2 overflow-hidden cursor-pointer select-none',
          'bg-gradient-to-b',
          'transition-all duration-200 ease-out',
          'motion-reduce:transition-none motion-reduce:transform-none',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
          colors.border,
          colors.bg,
          'bg-surface dark:bg-surface-dark',
          isInteractive && [
            'hover:-translate-y-3 hover:shadow-glow-lg hover:z-10',
          ],
          selected && [
            'ring-2 ring-primary-400 -translate-y-3 shadow-glow-lg z-10',
          ],
          disabled && 'opacity-40 cursor-not-allowed grayscale',
          !playable && !disabled && 'opacity-60 cursor-not-allowed',
          className,
        )}
      >
        {/* Cost circle */}
        <div
          className={clsx(
            'absolute top-1.5 left-1.5 w-7 h-7 rounded-full flex items-center justify-center',
            'text-sm font-bold shadow-soft',
            'bg-surface dark:bg-surface-dark border border-border dark:border-border-dark',
            'text-foreground dark:text-foreground-dark',
          )}
        >
          {card.cost}
        </div>

        {/* Upgraded indicator */}
        {card.upgraded && (
          <div className="absolute top-1.5 right-1.5">
            <svg
              className="w-4 h-4 text-amber-400"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
        )}

        {/* Card name */}
        <div className="mt-10 px-2 text-center">
          <h4 className="text-xs font-bold text-foreground dark:text-foreground-dark leading-tight truncate">
            {card.name}
          </h4>
        </div>

        {/* Type badge */}
        <div className="flex justify-center mt-1">
          <span
            className={clsx(
              'px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider',
              colors.badge,
            )}
          >
            {card.type}
          </span>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-3 mt-2 px-2">
          {card.damage !== undefined && (
            <span className="text-xs font-bold text-red-400">
              ⚔ {card.damage}
            </span>
          )}
          {card.block !== undefined && (
            <span className="text-xs font-bold text-blue-400">
              🛡 {card.block}
            </span>
          )}
        </div>

        {/* Description */}
        <div className="absolute bottom-1.5 left-1.5 right-1.5">
          <p className="text-[9px] text-foreground-muted dark:text-foreground-muted-dark leading-tight text-center line-clamp-2">
            {card.description}
          </p>
        </div>
      </div>
    </Tooltip>
  );
};

export default CardComponent;
