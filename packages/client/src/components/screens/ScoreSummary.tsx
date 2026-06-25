import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import type { ScoreBreakdown } from '@delve/engine';

interface ScoreLineItem {
  label: string;
  value: number;
  key: keyof Omit<ScoreBreakdown, 'total'>;
}

const LINE_ITEMS: ScoreLineItem[] = [
  { label: 'Floor Bonus', value: 0, key: 'floorBonus' },
  { label: 'Kill Bonus', value: 0, key: 'killBonus' },
  { label: 'Elite Bonus', value: 0, key: 'eliteBonus' },
  { label: 'Boss Bonus', value: 0, key: 'bossBonus' },
  { label: 'Gold Bonus', value: 0, key: 'goldBonus' },
  { label: 'Win Bonus', value: 0, key: 'winBonus' },
];

interface ScoreSummaryProps {
  breakdown: ScoreBreakdown;
  animate?: boolean;
  className?: string;
}

function useCountUp(target: number, duration: number, enabled: boolean): number {
  const [current, setCurrent] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      setCurrent(target);
      return;
    }

    setCurrent(0);
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(target * eased));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    }

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [target, duration, enabled]);

  return current;
}

const AnimatedValue: React.FC<{ value: number; animate: boolean; delay: number }> = ({
  value,
  animate,
  delay,
}) => {
  const [started, setStarted] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      setStarted(true);
      return;
    }
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [animate, delay]);

  const displayed = useCountUp(value, 600, started && animate);

  return (
    <span
      className={clsx(
        'tabular-nums font-semibold text-foreground dark:text-foreground-dark',
        'transition-opacity duration-300 motion-reduce:transition-none',
        started ? 'opacity-100' : 'opacity-0',
      )}
    >
      {started ? (animate ? displayed : value) : 0}
    </span>
  );
};

export const ScoreSummary: React.FC<ScoreSummaryProps> = ({
  breakdown,
  animate = true,
  className,
}) => {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shouldAnimate = animate && !reducedMotion;

  return (
    <div
      className={clsx(
        'rounded-2xl bg-surface dark:bg-surface-dark border border-border dark:border-border-dark p-6',
        className,
      )}
    >
      <h3 className="text-lg font-bold text-foreground dark:text-foreground-dark mb-4">
        Score Breakdown
      </h3>

      <div className="space-y-3">
        {LINE_ITEMS.map((item, index) => {
          const value = breakdown[item.key];
          if (value === 0) return null;
          return (
            <div
              key={item.key}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-foreground-muted dark:text-foreground-muted-dark">
                {item.label}
              </span>
              <AnimatedValue
                value={value}
                animate={shouldAnimate}
                delay={index * 120}
              />
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-border dark:border-border-dark" />

      {/* Total */}
      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-foreground dark:text-foreground-dark">
          Total
        </span>
        <span
          className={clsx(
            'text-2xl font-extrabold tabular-nums',
            'bg-gradient-to-br from-primary-500 to-secondary-500 bg-clip-text text-transparent',
          )}
        >
          <AnimatedValue
            value={breakdown.total}
            animate={shouldAnimate}
            delay={LINE_ITEMS.length * 120}
          />
        </span>
      </div>
    </div>
  );
};

export default ScoreSummary;
