import React from 'react';
import clsx from 'clsx';
import type { PlayerState, RelicDef } from '../../types/game';
import { Tooltip } from '../shared/Tooltip';

export interface PlayerHUDProps {
  player: PlayerState;
  drawPileCount: number;
  discardPileCount: number;
  exhaustPileCount: number;
  className?: string;
}

const RelicIcon: React.FC<{ relic: RelicDef }> = ({ relic }) => (
  <Tooltip content={`${relic.name}: ${relic.description}`}>
    <div
      className={clsx(
        'w-8 h-8 rounded-lg flex items-center justify-center',
        'bg-gradient-to-br from-amber-500/20 to-amber-700/10',
        'border border-amber-500/30',
        'text-amber-400',
      )}
      aria-label={`Relic: ${relic.name}`}
    >
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1L15.5 8.5L23 9.5L17.5 15L19 23L12 19L5 23L6.5 15L1 9.5L8.5 8.5L12 1Z" />
      </svg>
    </div>
  </Tooltip>
);

export const PlayerHUD: React.FC<PlayerHUDProps> = ({
  player,
  drawPileCount,
  discardPileCount,
  exhaustPileCount,
  className,
}) => {
  const hpPercent = Math.max(0, (player.hp / player.maxHp) * 100);

  return (
    <div
      className={clsx(
        'flex flex-wrap items-center gap-4 px-4 py-3 rounded-2xl',
        'bg-surface/80 dark:bg-surface-dark/80 backdrop-blur',
        'border border-border dark:border-border-dark',
        'shadow-soft-md',
        className,
      )}
      role="region"
      aria-label="Player status"
    >
      {/* HP bar */}
      <div className="flex items-center gap-3 min-w-[180px]">
        <svg
          className="w-5 h-5 text-red-400 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" />
        </svg>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-0.5">
            <span className="text-[10px] font-semibold text-foreground-muted dark:text-foreground-muted-dark uppercase tracking-wider">
              HP
            </span>
            <span className="text-xs font-bold tabular-nums text-foreground dark:text-foreground-dark">
              {player.hp}/{player.maxHp}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className={clsx(
                'h-full rounded-full transition-all duration-300 ease-out',
                'bg-gradient-to-r from-green-600 to-green-400',
                'motion-reduce:transition-none',
              )}
              style={{ width: `${hpPercent}%` }}
              role="progressbar"
              aria-valuenow={player.hp}
              aria-valuemin={0}
              aria-valuemax={player.maxHp}
              aria-label={`Player HP: ${player.hp} of ${player.maxHp}`}
            />
          </div>
        </div>
      </div>

      {/* Block */}
      <div className="flex items-center gap-1.5">
        <svg
          className="w-5 h-5 text-blue-400"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L3 7V12C3 17.25 6.75 21.5 12 23C17.25 21.5 21 17.25 21 12V7L12 2Z" />
        </svg>
        <span
          className="text-sm font-bold tabular-nums text-blue-400"
          aria-label={`Block: ${player.block}`}
        >
          {player.block}
        </span>
      </div>

      {/* Gold */}
      <div className="flex items-center gap-1.5">
        <svg
          className="w-5 h-5 text-amber-400"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="10"
            fontWeight="bold"
            fill="#78350f"
          >
            $
          </text>
        </svg>
        <span
          className="text-sm font-bold tabular-nums text-amber-400"
          aria-label={`Gold: ${player.gold}`}
        >
          {player.gold}
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-8 bg-border dark:bg-border-dark" aria-hidden="true" />

      {/* Relics */}
      {player.relics.length > 0 && (
        <div className="flex items-center gap-1.5" role="group" aria-label="Relics">
          {player.relics.map((relic) => (
            <RelicIcon key={relic.id} relic={relic} />
          ))}
        </div>
      )}

      {/* Divider */}
      {player.relics.length > 0 && (
        <div className="w-px h-8 bg-border dark:bg-border-dark" aria-hidden="true" />
      )}

      {/* Pile counts */}
      <div className="flex items-center gap-3">
        <Tooltip content="Draw pile">
          <div className="flex items-center gap-1" aria-label={`Draw pile: ${drawPileCount} cards`}>
            <svg
              className="w-4 h-4 text-primary-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M7 7H17M7 12H17M7 17H12" />
            </svg>
            <span className="text-xs font-bold tabular-nums text-foreground dark:text-foreground-dark">
              {drawPileCount}
            </span>
          </div>
        </Tooltip>

        <Tooltip content="Discard pile">
          <div className="flex items-center gap-1" aria-label={`Discard pile: ${discardPileCount} cards`}>
            <svg
              className="w-4 h-4 text-foreground-muted dark:text-foreground-muted-dark"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M9 9L15 15M15 9L9 15" />
            </svg>
            <span className="text-xs font-bold tabular-nums text-foreground-muted dark:text-foreground-muted-dark">
              {discardPileCount}
            </span>
          </div>
        </Tooltip>

        <Tooltip content="Exhaust pile">
          <div className="flex items-center gap-1" aria-label={`Exhaust pile: ${exhaustPileCount} cards`}>
            <svg
              className="w-4 h-4 text-red-400/60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
              <path d="M15 9L9 15M9 9L15 15" />
            </svg>
            <span className="text-xs font-bold tabular-nums text-red-400/60">
              {exhaustPileCount}
            </span>
          </div>
        </Tooltip>
      </div>
    </div>
  );
};

export default PlayerHUD;
