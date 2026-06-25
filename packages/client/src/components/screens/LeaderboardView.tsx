import React, { useState, useEffect, useCallback } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { EmptyState } from '../shared/EmptyState';
import { getDailyLeaderboard, getAllTimeLeaderboard } from '../../api/leaderboardApi';
import { useAuthStore } from '../../state/authStore';
import type { LeaderboardEntry, LeaderboardResponse } from '@delve/engine';

type LeaderboardTab = 'daily' | 'alltime';

interface LeaderboardViewProps {
  className?: string;
}

const PAGE_SIZE = 10;

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ className }) => {
  const [tab, setTab] = useState<LeaderboardTab>('daily');
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const currentUser = useAuthStore((s) => s.user);

  const fetchData = useCallback(async (activeTab: LeaderboardTab, activePage: number) => {
    try {
      setLoading(true);
      setError(null);
      const response =
        activeTab === 'daily'
          ? await getDailyLeaderboard(undefined, activePage, PAGE_SIZE)
          : await getAllTimeLeaderboard(activePage, PAGE_SIZE);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(tab, page);
  }, [tab, page, fetchData]);

  const handleTabChange = (newTab: LeaderboardTab) => {
    if (newTab !== tab) {
      setTab(newTab);
      setPage(1);
    }
  };

  const totalPages = data ? Math.max(1, Math.ceil(data.total / (data.pageSize || PAGE_SIZE))) : 1;

  return (
    <div className={clsx('w-full max-w-2xl mx-auto', className)}>
      <h2 className="text-2xl font-bold text-foreground dark:text-foreground-dark mb-6">
        Leaderboard
      </h2>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 rounded-xl bg-surface-raised dark:bg-surface-raised-dark" role="tablist">
        {(['daily', 'alltime'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => handleTabChange(t)}
            className={clsx(
              'flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ease-out',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
              'motion-reduce:transition-none',
              tab === t
                ? 'bg-gradient-to-br from-primary-600 to-secondary-500 text-white shadow-md'
                : 'text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark',
            )}
          >
            {t === 'daily' ? 'Daily' : 'All-Time'}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          {/* Skeleton rows */}
          <div className="w-full space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-4 py-3 rounded-xl bg-surface dark:bg-surface-dark border border-border dark:border-border-dark animate-pulse"
              >
                <div className="w-8 h-5 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="flex-1 h-5 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="w-16 h-5 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        <EmptyState
          title="Failed to load"
          description={error}
          actionLabel="Retry"
          onAction={() => fetchData(tab, page)}
        />
      ) : !data || data.entries.length === 0 ? (
        <EmptyState
          title="No entries yet"
          description={
            tab === 'daily'
              ? "No one has completed today's daily challenge yet. Be the first!"
              : 'No runs have been submitted yet.'
          }
        />
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-border dark:border-border-dark">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-raised dark:bg-surface-raised-dark">
                  <th
                    scope="col"
                    className="px-4 py-3 text-left font-semibold text-foreground-muted dark:text-foreground-muted-dark w-16"
                  >
                    Rank
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left font-semibold text-foreground-muted dark:text-foreground-muted-dark"
                  >
                    Player
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right font-semibold text-foreground-muted dark:text-foreground-muted-dark w-24"
                  >
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.entries.map((entry: LeaderboardEntry) => {
                  const isCurrentUser = currentUser?.userId === entry.userId;
                  return (
                    <tr
                      key={`${entry.rank}-${entry.userId}`}
                      className={clsx(
                        'border-t border-border dark:border-border-dark transition-colors duration-150',
                        'motion-reduce:transition-none',
                        isCurrentUser
                          ? 'bg-primary-500/10 dark:bg-primary-500/20'
                          : 'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                      )}
                    >
                      <td className="px-4 py-3">
                        <span
                          className={clsx(
                            'inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold',
                            entry.rank === 1 && 'bg-amber-400/20 text-amber-600 dark:text-amber-400',
                            entry.rank === 2 && 'bg-gray-300/20 text-gray-600 dark:text-gray-400',
                            entry.rank === 3 && 'bg-orange-400/20 text-orange-600 dark:text-orange-400',
                            entry.rank > 3 && 'text-foreground-muted dark:text-foreground-muted-dark',
                          )}
                        >
                          {entry.rank}
                        </span>
                      </td>
                      <td
                        className={clsx(
                          'px-4 py-3 font-medium',
                          isCurrentUser
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-foreground dark:text-foreground-dark',
                        )}
                      >
                        {entry.displayName}
                        {isCurrentUser && (
                          <span className="ml-2 text-xs text-primary-500">(You)</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums font-semibold text-foreground dark:text-foreground-dark">
                        {entry.score.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
                Showing {(page - 1) * PAGE_SIZE + 1}-
                {Math.min(page * PAGE_SIZE, data.total)} of {data.total}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LeaderboardView;
