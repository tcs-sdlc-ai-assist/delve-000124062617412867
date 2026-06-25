import * as runRepository from "../repositories/runRepository";
import type { LeaderboardResult } from "../repositories/runRepository";

const CACHE_TTL_MS = 30_000;

interface CacheEntry {
  data: LeaderboardResult;
  timestamp: number;
}

const cache = new Map<string, CacheEntry>();

function getCached(key: string): LeaderboardResult | null {
  const entry = cache.get(key);
  if (!entry) {
    return null;
  }
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCache(key: string, data: LeaderboardResult): void {
  cache.set(key, { data, timestamp: Date.now() });
}

function getTodayDateUTC(): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getDailyLeaderboard(
  date?: string,
  page: number = 1,
  pageSize: number = 20
): Promise<LeaderboardResult> {
  const resolvedDate = date ?? getTodayDateUTC();
  const cacheKey = `daily:${resolvedDate}:${page}:${pageSize}`;

  const cached = getCached(cacheKey);
  if (cached) {
    return cached;
  }

  const result = await runRepository.getDailyLeaderboard(
    resolvedDate,
    page,
    pageSize
  );

  setCache(cacheKey, result);
  return result;
}

export async function getAllTimeLeaderboard(
  page: number = 1,
  pageSize: number = 20
): Promise<LeaderboardResult> {
  const cacheKey = `alltime:${page}:${pageSize}`;

  const cached = getCached(cacheKey);
  if (cached) {
    return cached;
  }

  const result = await runRepository.getAllTimeLeaderboard(page, pageSize);

  setCache(cacheKey, result);
  return result;
}
