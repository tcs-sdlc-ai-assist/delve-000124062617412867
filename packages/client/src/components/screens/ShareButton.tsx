import React, { useState, useCallback } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import type { RunMode } from '@delve/engine';

interface ShareButtonProps {
  mode: RunMode;
  score: number;
  floor: number;
  won: boolean;
  date?: string;
  className?: string;
}

function buildShareText(props: ShareButtonProps): string {
  const { mode, score, floor, won, date } = props;
  const modeLabel = mode === 'daily' ? 'Daily Challenge' : 'Endless Mode';
  const result = won ? '🏆 Victory!' : '💀 Defeated';
  const dateStr = date
    ? ` (${new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})`
    : '';

  return [
    `Delve ${modeLabel}${dateStr}`,
    result,
    `Score: ${score.toLocaleString()}`,
    `Floor: ${floor}`,
    '',
    'https://delve.game',
  ].join('\n');
}

export const ShareButton: React.FC<ShareButtonProps> = (props) => {
  const { className } = props;
  const [copied, setCopied] = useState(false);

  const handleShare = useCallback(async () => {
    const text = buildShareText(props);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [props]);

  return (
    <div className={clsx('relative inline-flex', className)}>
      <Button variant="secondary" size="md" onClick={handleShare}>
        {/* Share icon */}
        <svg
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        {copied ? 'Copied!' : 'Share Result'}
      </Button>

      {/* Copied toast */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className={clsx(
            'absolute -top-10 left-1/2 -translate-x-1/2',
            'px-3 py-1.5 rounded-lg text-xs font-medium',
            'bg-success-light dark:bg-success-dark/20 text-success-foreground dark:text-green-300',
            'border border-success/30 shadow-soft-md',
            'motion-safe:animate-fade-in motion-reduce:animate-none',
          )}
        >
          Copied to clipboard!
        </div>
      )}
    </div>
  );
};

export default ShareButton;
