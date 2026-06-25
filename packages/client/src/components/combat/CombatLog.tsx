import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';

export interface CombatLogEntry {
  id: string;
  message: string;
  timestamp: number;
  type: 'action' | 'damage' | 'block' | 'status' | 'system';
}

export interface CombatLogProps {
  entries: CombatLogEntry[];
  className?: string;
}

const typeColors: Record<CombatLogEntry['type'], string> = {
  action: 'text-primary-400',
  damage: 'text-red-400',
  block: 'text-blue-400',
  status: 'text-amber-400',
  system: 'text-foreground-muted dark:text-foreground-muted-dark',
};

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export const CombatLog: React.FC<CombatLogProps> = ({
  entries,
  className,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries.length]);

  return (
    <div
      className={clsx(
        'flex flex-col rounded-2xl overflow-hidden',
        'bg-surface/60 dark:bg-surface-dark/60 backdrop-blur',
        'border border-border dark:border-border-dark',
        'shadow-soft',
        className,
      )}
    >
      <div className="px-3 py-2 border-b border-border dark:border-border-dark">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground-muted dark:text-foreground-muted-dark">
          Combat Log
        </h3>
      </div>
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 space-y-1 max-h-40 scrollbar-thin"
        aria-live="polite"
        aria-relevant="additions"
        role="log"
      >
        {entries.length === 0 && (
          <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark italic">
            Combat started...
          </p>
        )}
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-start gap-2 text-xs animate-fade-in motion-reduce:animate-none"
          >
            <span className="text-foreground-muted dark:text-foreground-muted-dark tabular-nums shrink-0">
              {formatTime(entry.timestamp)}
            </span>
            <span className={clsx('leading-relaxed', typeColors[entry.type])}>
              {entry.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CombatLog;
