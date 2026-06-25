import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

export interface GoldDisplayProps {
  amount: number;
  className?: string;
}

function formatGold(value: number): string {
  return value.toLocaleString('en-US');
}

export const GoldDisplay: React.FC<GoldDisplayProps> = ({
  amount,
  className,
}) => {
  const prevAmountRef = useRef(amount);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (prevAmountRef.current !== amount) {
      setAnimate(true);
      prevAmountRef.current = amount;
      const timer = setTimeout(() => setAnimate(false), 500);
      return () => clearTimeout(timer);
    }
  }, [amount]);

  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2 px-4 py-2 rounded-xl',
        'bg-surface dark:bg-surface-dark border border-border dark:border-border-dark',
        'shadow-soft-md',
        animate && 'animate-bounce-in motion-reduce:animate-none',
        className,
      )}
      role="status"
      aria-label={`${amount} gold`}
    >
      {/* Coin SVG icon */}
      <svg
        className="h-5 w-5 text-warning"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2" />
        <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.4" />
        <circle cx="12" cy="12" r="6" fill="currentColor" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="white"
        >
          $
        </text>
      </svg>
      <span className="text-base font-bold text-foreground dark:text-foreground-dark tabular-nums">
        {formatGold(amount)}
      </span>
    </div>
  );
};

export default GoldDisplay;
