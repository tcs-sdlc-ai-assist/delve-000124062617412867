import React, { useEffect, useCallback } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';

export interface EndTurnButtonProps {
  onEndTurn: () => void;
  disabled?: boolean;
  className?: string;
}

export const EndTurnButton: React.FC<EndTurnButtonProps> = ({
  onEndTurn,
  disabled = false,
  className,
}) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'e' || e.key === 'E') {
        if (disabled) return;
        if (
          document.activeElement instanceof HTMLInputElement ||
          document.activeElement instanceof HTMLTextAreaElement
        ) {
          return;
        }
        e.preventDefault();
        onEndTurn();
      }
    },
    [onEndTurn, disabled],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div className={clsx('relative', className)}>
      <Button
        variant="primary"
        size="lg"
        onClick={onEndTurn}
        disabled={disabled}
        className="min-w-[140px] font-bold text-base"
      >
        End Turn
      </Button>
      <span
        className={clsx(
          'absolute -top-2 -right-2 px-1.5 py-0.5 text-[10px] font-bold',
          'bg-surface dark:bg-surface-dark border border-border dark:border-border-dark',
          'rounded-md shadow-soft text-foreground-muted dark:text-foreground-muted-dark',
        )}
        aria-hidden="true"
      >
        E
      </span>
    </div>
  );
};

export default EndTurnButton;
