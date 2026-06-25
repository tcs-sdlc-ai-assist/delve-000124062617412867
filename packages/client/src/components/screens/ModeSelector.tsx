import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { StatusBadge } from '../shared/StatusBadge';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { getDailySeed } from '../../api/seedApi';
import type { DailySeedResponse, RunMode } from '@delve/engine';

interface ModeSelectorProps {
  onSelectMode: (mode: RunMode, seed: string, contentVersion: string) => void;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function generateEndlessSeed(): string {
  return `endless-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode }) => {
  const [dailySeed, setDailySeed] = useState<DailySeedResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchSeed() {
      try {
        setLoading(true);
        setError(null);
        const data = await getDailySeed();
        if (!cancelled) {
          setDailySeed(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load daily seed');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    fetchSeed();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDailyClick = () => {
    if (dailySeed) {
      onSelectMode('daily', dailySeed.seed, dailySeed.contentVersion);
    }
  };

  const handleEndlessClick = () => {
    const seed = generateEndlessSeed();
    const version = dailySeed?.contentVersion ?? '1.0.0';
    onSelectMode('endless', seed, version);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-background dark:bg-background-dark">
      {/* Hero section */}
      <div className="text-center mb-12 motion-safe:animate-fade-in">
        <h1
          className={clsx(
            'text-5xl md:text-6xl font-extrabold tracking-tight mb-4',
            'bg-gradient-to-br from-primary-500 to-secondary-500 bg-clip-text text-transparent',
          )}
        >
          Delve
        </h1>
        <p className="text-lg text-foreground-muted dark:text-foreground-muted-dark max-w-md mx-auto">
          Choose your challenge. Descend into the dungeon.
        </p>
      </div>

      {/* Mode cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {/* Daily Challenge Card */}
        <Card
          hoverable
          onClick={dailySeed ? handleDailyClick : undefined}
          className={clsx(
            'relative overflow-hidden p-6',
            !dailySeed && 'opacity-60 cursor-not-allowed',
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-secondary-500/10 pointer-events-none" />
          <div className="relative z-10">
            {/* Icon */}
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-secondary-500 text-white shadow-lg">
              <svg
                className="h-6 w-6"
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-foreground dark:text-foreground-dark mb-1">
              Daily Challenge
            </h2>

            {loading ? (
              <div className="flex items-center gap-2 mt-3">
                <LoadingSpinner size="sm" />
                <span className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
                  Loading today&apos;s seed…
                </span>
              </div>
            ) : error ? (
              <p className="text-sm text-error-foreground dark:text-red-400 mt-2" role="alert">
                {error}
              </p>
            ) : dailySeed ? (
              <>
                <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark mb-3">
                  {formatDate(dailySeed.date)}
                </p>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge variant="info">
                    Seed: {dailySeed.seed.slice(0, 8)}…
                  </StatusBadge>
                  <StatusBadge variant="warning">1 Attempt</StatusBadge>
                </div>
              </>
            ) : null}
          </div>
        </Card>

        {/* Endless Mode Card */}
        <Card hoverable onClick={handleEndlessClick} className="relative overflow-hidden p-6">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/10 to-primary-600/10 pointer-events-none" />
          <div className="relative z-10">
            {/* Icon */}
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-secondary-500 to-primary-600 text-white shadow-lg">
              <svg
                className="h-6 w-6"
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
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-foreground dark:text-foreground-dark mb-1">
              Endless Mode
            </h2>
            <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark mb-3">
              Fresh seed every run. No limits.
            </p>
            <div className="flex flex-wrap gap-2">
              <StatusBadge variant="neutral">Unranked</StatusBadge>
              <StatusBadge variant="success">Fresh Seed</StatusBadge>
            </div>
          </div>
        </Card>
      </div>

      {/* Retry button for error state */}
      {error && (
        <Button
          variant="secondary"
          size="sm"
          className="mt-6"
          onClick={() => window.location.reload()}
        >
          Retry
        </Button>
      )}
    </div>
  );
};

export default ModeSelector;
