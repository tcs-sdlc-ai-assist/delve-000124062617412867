import { useState, useCallback } from 'react';
import type { LeaderboardEntry } from '@delve/engine';
import * as leaderboardApi from '../api/leaderboardApi';

interface UseLeaderboardReturn {
  dailyEntries: LeaderboardEntry[];
  allTimeEntries: LeaderboardEntry[];
  loading: boolean;
  error: string | null;
  fetchDaily: (date?: string, page?: number) => Promise<void>;
  fetchAllTime: (page?: number) => Promise<void>;
}

export function useLeaderboard(): UseLeaderboardReturn {
  const [dailyEntries, setDailyEntries] = useState<LeaderboardEntry[]>([]);
  const [allTimeEntries, setAllTimeEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDaily = useCallback(async (date?: string, page?: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await leaderboardApi.getDailyLeaderboard(date, page);
      setDailyEntries(response.entries);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch daily leaderboard';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAllTime = useCallback(async (page?: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await leaderboardApi.getAllTimeLeaderboard(page);
      setAllTimeEntries(response.entries);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch all-time leaderboard';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    dailyEntries,
    allTimeEntries,
    loading,
    error,
    fetchDaily,
    fetchAllTime,
  };
}
