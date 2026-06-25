export type RunMode = 'daily' | 'endless';

export type CardType = 'attack' | 'skill' | 'power';

export type IntentType = 'attack' | 'defend' | 'buff' | 'debuff' | 'unknown';

export type NodeType = 'combat' | 'elite' | 'event' | 'shop' | 'rest' | 'treasure' | 'boss';

export interface StatusEffect {
  id: string;
  name: string;
  stacks: number;
  duration: number;
}

export interface CardDef {
  id: string;
  name: string;
  type: CardType;
  cost: number;
  description: string;
  damage?: number;
  block?: number;
  effects?: StatusEffect[];
  upgraded: boolean;
  upgradeOf?: string;
}

export interface RelicDef {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'boss';
}

export interface IntentPattern {
  type: IntentType;
  value: number;
  repeat?: number;
}

export interface EnemyDef {
  id: string;
  name: string;
  hp: number;
  intents: IntentPattern[];
}

export interface MapNode {
  id: string;
  floor: number;
  type: NodeType;
  x: number;
  y: number;
  connections: string[];
}

export interface MapLayout {
  nodes: MapNode[];
  startNodeIds: string[];
  bossNodeId: string;
}

export interface ContentData {
  cards: CardDef[];
  relics: RelicDef[];
  enemies: EnemyDef[];
  bosses: EnemyDef[];
  starterDeck: string[];
  contentVersion: string;
}

export interface ActionLogEntry {
  t: number;
  action: string;
  params: Record<string, unknown>;
}

export interface PlayerState {
  hp: number;
  maxHp: number;
  block: number;
  energy: number;
  maxEnergy: number;
  gold: number;
  relics: RelicDef[];
}

export interface EnemyInstance {
  id: string;
  def: EnemyDef;
  hp: number;
  maxHp: number;
  block: number;
  intentIndex: number;
  statusEffects: StatusEffect[];
}

export interface CombatState {
  enemies: EnemyInstance[];
  hand: CardDef[];
  drawPile: CardDef[];
  discardPile: CardDef[];
  exhaustPile: CardDef[];
  turn: number;
}

export interface EngineState {
  mode: RunMode;
  seed: string;
  contentVersion: string;
  player: PlayerState;
  combat: CombatState | null;
  map: MapLayout;
  currentNodeId: string | null;
  visitedNodeIds: string[];
  deck: CardDef[];
  floor: number;
  act: number;
  actionLog: ActionLogEntry[];
  score: number;
  gameOver: boolean;
  won: boolean;
}

export interface ScoreBreakdown {
  floorBonus: number;
  killBonus: number;
  eliteBonus: number;
  bossBonus: number;
  goldBonus: number;
  winBonus: number;
  total: number;
}

export interface RunResult {
  score: number;
  floor: number;
  win: boolean;
  scoreBreakdown: ScoreBreakdown;
  reason?: string;
}

export interface ReplayResult {
  valid: boolean;
  score: number;
  floor: number;
  win: boolean;
  reason?: string;
}
