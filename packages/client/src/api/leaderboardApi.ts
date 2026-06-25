import { API_PATHS } from '@delve/engine';
import type { LeaderboardResponse } from '@delve/engine';
import { get } from './client';

export function getDailyLeaderboard(
  date?: string,
  page?: number,
  pageSize?: number,
): Promise<LeaderboardResponse> {
  return get<LeaderboardResponse>(API_PATHS.LEADERBOARD_DAILY, {
    date,
    page,
    pageSize,
  });
}

export function getAllTimeLeaderboard(
  page?: number,
  pageSize?: number,
): Promise<LeaderboardResponse> {
  return get<LeaderboardResponse>(API_PATHS.LEADERBOARD_ALLTIME, {
    page,
    pageSize,
  });
}
