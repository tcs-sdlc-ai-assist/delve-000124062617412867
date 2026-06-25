/**
 * Re-export API types from @delve/engine for convenience.
 * Client code can import from '@/api/types' instead of reaching into the engine.
 */
export type {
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
} from '@delve/engine';

export type {
  RunMode,
  CardType,
  IntentType,
  NodeType,
  StatusEffect,
  CardDef,
  RelicDef,
  IntentPattern,
  EnemyDef,
  MapNode,
  MapLayout,
  ContentData,
  ActionLogEntry,
  PlayerState,
  EnemyInstance,
  CombatState,
  EngineState,
  ScoreBreakdown,
  RunResult,
  ReplayResult,
} from '@delve/engine';
