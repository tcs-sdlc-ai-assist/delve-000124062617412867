import { useState, useCallback } from 'react';
import type { UserStatsDTO } from '@delve/engine';
import * as statsApi from '../api/statsApi';

interface UseStatsReturn {
  stats: UserStatsDTO | null;
  loading: boolean;
  error: string | null;
  fetchStats: () => Promise<void>;
}

export function useStats(): UseStatsReturn {
  const [stats, setStats] = useState<UserStatsDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await statsApi.getUserStats();
      setStats(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch stats';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    stats,
    loading,
    error,
    fetchStats,
  };
}
