import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Card } from '../shared/Card';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { EmptyState } from '../shared/EmptyState';
import { getUserStats } from '../../api/statsApi';
import type { UserStatsDTO } from '@delve/engine';

interface StatsViewProps {
  className?: string;
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, trend, trendLabel }) => {
  const trendColors: Record<string, string> = {
    up: 'text-green-500 dark:text-green-400',
    down: 'text-red-500 dark:text-red-400',
    neutral: 'text-foreground-muted dark:text-foreground-muted-dark',
  };

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600/20 to-secondary-500/20 text-primary-500">
          {icon}
        </div>
        {trend && trendLabel && (
          <div className={clsx('flex items-center gap-1 text-xs font-medium', trendColors[trend])}>
            {trend === 'up' && (
              <svg className="h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            )}
            {trend === 'down' && (
              <svg className="h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            )}
            {trendLabel}
          </div>
        )}
      </div>
      <p className="text-2xl font-extrabold tabular-nums text-foreground dark:text-foreground-dark">
        {value}
      </p>
      <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark mt-1">
        {label}
      </p>
    </Card>
  );
};

export const StatsView: React.FC<StatsViewProps> = ({ className }) => {
  const [stats, setStats] = useState<UserStatsDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchStats() {
      try {
        setLoading(true);
        setError(null);
        const data = await getUserStats();
        if (!cancelled) {
          setStats(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load stats');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    fetchStats();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className={clsx('flex items-center justify-center py-16', className)}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="Failed to load stats"
        description={error}
        actionLabel="Retry"
        onAction={() => window.location.reload()}
        className={className}
      />
    );
  }

  if (!stats) {
    return (
      <EmptyState
        title="No stats yet"
        description="Complete a run to see your stats here."
        className={className}
      />
    );
  }

  const winRate = stats.runs > 0 ? ((stats.wins / stats.runs) * 100).toFixed(1) : '0.0';

  const swordIcon = (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );

  const trophyIcon = (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );

  const percentIcon = (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  const starIcon = (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );

  const floorIcon = (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );

  const fireIcon = (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  );

  return (
    <div className={clsx('w-full max-w-3xl mx-auto', className)}>
      <h2 className="text-2xl font-bold text-foreground dark:text-foreground-dark mb-6">
        Your Stats
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          label="Total Runs"
          value={stats.runs}
          icon={swordIcon}
        />
        <StatCard
          label="Wins"
          value={stats.wins}
          icon={trophyIcon}
          trend={stats.wins > 0 ? 'up' : 'neutral'}
          trendLabel={stats.wins > 0 ? `${stats.wins} victories` : undefined}
        />
        <StatCard
          label="Win Rate"
          value={`${winRate}%`}
          icon={percentIcon}
          trend={
            parseFloat(winRate) >= 50
              ? 'up'
              : parseFloat(winRate) > 0
                ? 'neutral'
                : 'neutral'
          }
          trendLabel={stats.runs > 0 ? `${stats.wins}/${stats.runs}` : undefined}
        />
        <StatCard
          label="Best Score"
          value={stats.bestScore.toLocaleString()}
          icon={starIcon}
        />
        <StatCard
          label="Best Floor"
          value={stats.bestFloor}
          icon={floorIcon}
        />
        <StatCard
          label="Current Streak"
          value={stats.streak}
          icon={fireIcon}
          trend={stats.streak > 0 ? 'up' : 'neutral'}
          trendLabel={stats.streak > 0 ? `${stats.streak} in a row` : undefined}
        />
        <StatCard
          label="Longest Streak"
          value={stats.longestStreak}
          icon={fireIcon}
        />
      </div>
    </div>
  );
};

export default StatsView;
