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

export type Screen =
  | 'mode-select'
  | 'map'
  | 'combat'
  | 'card-reward'
  | 'deck'
  | 'shop'
  | 'rest'
  | 'event'
  | 'run-end'
  | 'replay'
  | 'leaderboard'
  | 'stats'
  | 'settings'
  | 'login'
  | 'register';

export type RunStatus = 'idle' | 'active' | 'paused' | 'ended';

export type CombatPhase = 'player-turn' | 'enemy-turn' | 'reward' | 'ended';
