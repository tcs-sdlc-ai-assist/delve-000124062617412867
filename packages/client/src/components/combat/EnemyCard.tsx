import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import type { EnemyInstance } from '../../types/game';
import { IntentIcon } from './IntentIcon';

export interface EnemyCardProps {
  enemy: EnemyInstance;
  index: number;
  targeted?: boolean;
  onClick?: (index: number) => void;
  className?: string;
}

export const EnemyCard: React.FC<EnemyCardProps> = ({
  enemy,
  index,
  targeted = false,
  onClick,
  className,
}) => {
  const [shaking, setShaking] = useState(false);
  const [prevHp, setPrevHp] = useState(enemy.hp);
  const hpPercent = Math.max(0, (enemy.hp / enemy.maxHp) * 100);
  const currentIntent =
    enemy.def.intents.length > 0
      ? enemy.def.intents[enemy.intentIndex % enemy.def.intents.length]
      : null;

  useEffect(() => {
    if (enemy.hp < prevHp) {
      setShaking(true);
      const timer = setTimeout(() => setShaking(false), 500);
      setPrevHp(enemy.hp);
      return () => clearTimeout(timer);
    }
    setPrevHp(enemy.hp);
  }, [enemy.hp, prevHp]);

  const handleClick = () => {
    if (onClick) {
      onClick(index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && onClick) {
      e.preventDefault();
      onClick(index);
    }
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick ? handleClick : undefined}
      onKeyDown={onClick ? handleKeyDown : undefined}
      aria-label={`${enemy.def.name}. HP: ${enemy.hp} of ${enemy.maxHp}${
        currentIntent
          ? `. Intent: ${currentIntent.type} for ${currentIntent.value}`
          : ''
      }`}
      className={clsx(
        'relative flex flex-col items-center gap-2 p-4 rounded-2xl',
        'bg-surface/80 dark:bg-surface-dark/80 backdrop-blur',
        'border border-border dark:border-border-dark',
        'shadow-soft-md',
        'transition-all duration-200 ease-out',
        'motion-reduce:transition-none motion-reduce:transform-none',
        onClick && [
          'cursor-pointer',
          'hover:shadow-soft-lg hover:-translate-y-0.5',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
        ],
        targeted && 'ring-2 ring-red-400 shadow-glow',
        shaking && 'animate-shake motion-reduce:animate-none',
        className,
      )}
    >
      {/* Intent icon above */}
      {currentIntent && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2">
          <IntentIcon
            type={currentIntent.type}
            value={currentIntent.value}
            size="md"
          />
        </div>
      )}

      {/* Enemy name */}
      <h4 className="text-sm font-bold text-foreground dark:text-foreground-dark text-center">
        {enemy.def.name}
      </h4>

      {/* Enemy avatar placeholder */}
      <div
        className={clsx(
          'w-16 h-16 rounded-xl flex items-center justify-center',
          'bg-gradient-to-br from-red-900/40 to-red-700/20',
          'border border-red-500/30',
        )}
      >
        <svg
          className="w-8 h-8 text-red-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <circle cx="9" cy="9" r="1" fill="currentColor" />
          <circle cx="15" cy="9" r="1" fill="currentColor" />
        </svg>
      </div>

      {/* HP bar */}
      <div className="w-full">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] font-semibold text-foreground-muted dark:text-foreground-muted-dark uppercase tracking-wider">
            HP
          </span>
          <span className="text-xs font-bold tabular-nums text-foreground dark:text-foreground-dark">
            {enemy.hp}/{enemy.maxHp}
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className={clsx(
              'h-full rounded-full transition-all duration-300 ease-out',
              'bg-gradient-to-r from-red-600 to-red-400',
              'motion-reduce:transition-none',
            )}
            style={{ width: `${hpPercent}%` }}
            role="progressbar"
            aria-valuenow={enemy.hp}
            aria-valuemin={0}
            aria-valuemax={enemy.maxHp}
            aria-label={`Enemy HP: ${enemy.hp} of ${enemy.maxHp}`}
          />
        </div>
      </div>

      {/* Block indicator */}
      {enemy.block > 0 && (
        <div className="flex items-center gap-1">
          <svg
            className="w-4 h-4 text-blue-400"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L3 7V12C3 17.25 6.75 21.5 12 23C17.25 21.5 21 17.25 21 12V7L12 2Z" />
          </svg>
          <span className="text-xs font-bold text-blue-400">{enemy.block}</span>
        </div>
      )}

      {/* Status effects */}
      {enemy.statusEffects.length > 0 && (
        <div className="flex flex-wrap gap-1 justify-center">
          {enemy.statusEffects.map((effect) => (
            <span
              key={effect.id}
              className={clsx(
                'px-1.5 py-0.5 rounded-full text-[10px] font-semibold',
                'bg-purple-500/20 text-purple-300 border border-purple-500/30',
              )}
              title={`${effect.name}: ${effect.stacks} stacks`}
            >
              {effect.name} {effect.stacks > 1 && `×${effect.stacks}`}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default EnemyCard;
