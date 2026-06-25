import type { RunMode, ActionLogEntry, ContentData } from './types';

export interface RunSubmissionRequest {
  mode: RunMode;
  seed: string;
  contentVersion: string;
  actionLog: ActionLogEntry[];
  clientScore?: number;
}

export interface RunSubmissionResponse {
  runId: string;
  verified: boolean;
  score: number;
  ranked: boolean;
  rejectionReason?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  score: number;
  runId: string;
}

export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  total: number;
  page: number;
  pageSize: number;
}

export interface UserStatsDTO {
  userId: string;
  runs: number;
  wins: number;
  bestScore: number;
  bestFloor: number;
  streak: number;
  longestStreak: number;
}

export interface DailySeedResponse {
  seed: string;
  contentVersion: string;
  date: string;
}

export interface ShareableResultDTO {
  summary: string;
  shareUrl: string;
  score: number;
  floor: number;
  win: boolean;
  mode: RunMode;
  date: string;
}

export interface AuthRegisterRequest {
  username: string;
  displayName: string;
  password: string;
}

export interface AuthLoginRequest {
  username: string;
  password: string;
}

export interface AuthTokenResponse {
  token: string;
  user: {
    userId: string;
    username: string;
    displayName: string;
  };
}

export interface ContentResponse {
  content: ContentData;
  version: string;
}

export interface ErrorResponse {
  error: string;
  details?: string;
  statusCode: number;
}

export interface PaginationQuery {
  page?: number;
  pageSize?: number;
}
