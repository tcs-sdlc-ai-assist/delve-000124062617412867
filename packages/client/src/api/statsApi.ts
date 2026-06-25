import { API_PATHS } from '@delve/engine';
import type { UserStatsDTO } from '@delve/engine';
import { get } from './client';

export function getUserStats(): Promise<UserStatsDTO> {
  return get<UserStatsDTO>(API_PATHS.STATS);
}
