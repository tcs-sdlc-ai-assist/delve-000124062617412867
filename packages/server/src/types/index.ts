import { Request } from "express";

export type {
  RunMode,
  ActionLogEntry,
  ContentData,
  RunSubmissionRequest,
  RunSubmissionResponse,
  LeaderboardEntry,
  LeaderboardResponse,
  UserStatsDTO,
  DailySeedResponse,
  ShareableResultDTO,
  AuthRegisterRequest,
  AuthLoginRequest,
  AuthTokenResponse,
  ContentResponse,
  ErrorResponse,
  PaginationQuery,
  ReplayResult,
  RunResult,
  ScoreBreakdown,
} from "@delve/engine";

export interface AuthenticatedUser {
  userId: string;
  username: string;
  displayName: string;
  isGuest: false;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser | null;
    }
  }
}

export type RequestWithUser = Request & { user: AuthenticatedUser };

export {
  AppError,
  ValidationError,
  AuthenticationError,
  NotFoundError,
  ConflictError,
  VerificationFailedError,
  ServiceUnavailableError,
  InvalidActionLogError,
  ContentVersionMismatchError,
  AlreadySubmittedError,
  AttemptLimitExceededError,
} from "./errors";
