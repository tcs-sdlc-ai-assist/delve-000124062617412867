import React, { useEffect, useCallback, useState } from 'react';
import clsx from 'clsx';
import type { EnemyInstance } from '../../types/game';

export interface TargetingOverlayProps {
  enemies: EnemyInstance[];
  onSelectTarget: (index: number) => void;
  onCancel: () => void;
  className?: string;
}

export const TargetingOverlay: React.FC<TargetingOverlayProps> = ({
  enemies,
  onSelectTarget,
  onCancel,
  className,
}) => {
  const aliveEnemies = enemies
    .map((enemy, index) => ({ enemy, index }))
    .filter(({ enemy }) => enemy.hp > 0);

  const [focusedIndex, setFocusedIndex] = useState(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          e.preventDefault();
          onCancel();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          setFocusedIndex((prev) =>
            prev > 0 ? prev - 1 : aliveEnemies.length - 1,
          );
          break;
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          setFocusedIndex((prev) =>
            prev < aliveEnemies.length - 1 ? prev + 1 : 0,
          );
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (aliveEnemies[focusedIndex]) {
            onSelectTarget(aliveEnemies[focusedIndex].index);
          }
          break;
      }
    },
    [onCancel, onSelectTarget, aliveEnemies, focusedIndex],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div
      className={clsx(
        'fixed inset-0 z-50 flex items-center justify-center',
        'bg-black/40 backdrop-blur-sm',
        'animate-fade-in motion-reduce:animate-none',
        className,
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Select a target"
    >
      {/* Cancel hint */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2">
        <div
          className={clsx(
            'px-4 py-2 rounded-xl',
            'bg-surface/90 dark:bg-surface-dark/90 backdrop-blur',
            'border border-border dark:border-border-dark',
            'shadow-soft-lg',
            'text-sm font-medium text-foreground dark:text-foreground-dark',
          )}
        >
          Select a target — press{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-xs font-mono font-bold">
            ESC
          </kbd>{' '}
          to cancel
        </div>
      </div>

      {/* Target buttons */}
      <div className="flex items-end gap-8">
        {aliveEnemies.map(({ enemy, index }, arrIdx) => (
          <button
            key={enemy.id}
            onClick={() => onSelectTarget(index)}
            autoFocus={arrIdx === 0}
            className={clsx(
              'relative flex flex-col items-center gap-2 p-5 rounded-2xl',
              'bg-surface/90 dark:bg-surface-dark/90 backdrop-blur',
              'border-2 transition-all duration-200 ease-out',
              'motion-reduce:transition-none motion-reduce:transform-none',
              'cursor-pointer',
              'hover:-translate-y-1 hover:shadow-glow-lg',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2',
              arrIdx === focusedIndex
                ? 'border-red-400 shadow-glow'
                : 'border-border dark:border-border-dark shadow-soft-md',
            )}
            aria-label={`Target ${enemy.def.name}. HP: ${enemy.hp} of ${enemy.maxHp}`}
          >
            {/* Targeting reticle */}
            <div className="absolute -top-3 -right-3">
              <svg
                className="w-6 h-6 text-red-400 animate-pulse-glow motion-reduce:animate-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2V6M12 18V22M2 12H6M18 12H22" />
              </svg>
            </div>

            <span className="text-sm font-bold text-foreground dark:text-foreground-dark">
              {enemy.def.name}
            </span>

            {/* Mini HP bar */}
            <div className="w-24">
              <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300 motion-reduce:transition-none"
                  style={{
                    width: `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%`,
                  }}
                />
              </div>
              <span className="text-[10px] font-bold tabular-nums text-foreground-muted dark:text-foreground-muted-dark mt-0.5 block text-center">
                {enemy.hp}/{enemy.maxHp}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TargetingOverlay;
