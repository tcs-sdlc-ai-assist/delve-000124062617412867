import { API_PATHS } from '@delve/engine';
import type { DailySeedResponse } from '@delve/engine';
import { get } from './client';

export function getDailySeed(): Promise<DailySeedResponse> {
  return get<DailySeedResponse>(API_PATHS.DAILY_SEED);
}
