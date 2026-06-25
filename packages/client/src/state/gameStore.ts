import { create } from 'zustand';
import { Engine } from '@delve/engine';
import type {
  RunMode,
  CardDef,
  EnemyDef,
  PlayerState,
  CombatState,
  MapLayout,
  ContentData,
  ActionLogEntry,
  RelicDef,
} from '@delve/engine';
import type { RunStatus } from '../types/game';

interface GameState {
  mode: RunMode | null;
  seed: string;
  contentVersion: string;
  status: RunStatus;
  player: PlayerState;
  combat: CombatState | null;
  map: MapLayout | null;
  currentNodeId: string | null;
  visitedNodeIds: string[];
  deck: CardDef[];
  floor: number;
  act: number;
  score: number;
  gameOver: boolean;
  won: boolean;
}

interface GameActions {
  startRun: (mode: RunMode, seed: string, contentVersion: string, content: ContentData) => void;
  selectNode: (nodeId: string) => void;
  startCombat: (enemies: EnemyDef[]) => void;
  playCard: (cardIndex: number, targetIndex?: number) => void;
  endTurn: () => void;
  addCardToDeck: (card: CardDef) => void;
  removeCardFromDeck: (cardId: string) => void;
  upgradeCard: (cardId: string) => void;
  buyItem: (item: { itemType: string; cardId?: string; relicId?: string }, cost: number) => void;
  restHeal: () => void;
  restUpgrade: (cardId: string) => void;
  selectEventChoice: (choiceIndex: number) => void;
  endRun: () => void;
}

type GameStore = GameState & GameActions;

const DEFAULT_PLAYER: PlayerState = {
  hp: 80,
  maxHp: 80,
  block: 0,
  energy: 3,
  maxEnergy: 3,
  gold: 99,
  relics: [],
};

let engine: Engine | null = null;

function syncFromEngine(engineInstance: Engine): Partial<GameState> {
  const s = engineInstance.getCurrentState();
  return {
    mode: s.mode,
    seed: s.seed,
    contentVersion: s.contentVersion,
    player: s.player,
    combat: s.combat,
    map: s.map,
    currentNodeId: s.currentNodeId,
    visitedNodeIds: s.visitedNodeIds,
    deck: s.deck,
    floor: s.floor,
    act: s.act,
    score: s.score,
    gameOver: s.gameOver,
    won: s.won,
  };
}

function applyAction(action: string, params: Record<string, unknown>, turnCounter: number): Partial<GameState> {
  if (!engine) {
    throw new Error('Engine not initialized');
  }
  const entry: ActionLogEntry = { t: turnCounter, action, params };
  engine.applyAction(entry);
  return syncFromEngine(engine);
}

export const useGameStore = create<GameStore>((set, get) => {
  let turnCounter = 0;

  return {
    mode: null,
    seed: '',
    contentVersion: '',
    status: 'idle',
    player: { ...DEFAULT_PLAYER },
    combat: null,
    map: null,
    currentNodeId: null,
    visitedNodeIds: [],
    deck: [],
    floor: 0,
    act: 1,
    score: 0,
    gameOver: false,
    won: false,

    startRun: (mode: RunMode, seed: string, contentVersion: string, content: ContentData) => {
      turnCounter = 0;
      engine = new Engine(content, seed, contentVersion);
      const updates = applyAction('START_RUN', { mode }, turnCounter++);
      set({
        ...updates,
        mode,
        status: 'active',
      });
    },

    selectNode: (nodeId: string) => {
      const updates = applyAction('SELECT_NODE', { nodeId }, turnCounter++);
      set(updates);
    },

    startCombat: (_enemies: EnemyDef[]) => {
      const updates = applyAction('START_COMBAT', {}, turnCounter++);
      set(updates);
    },

    playCard: (cardIndex: number, targetIndex?: number) => {
      const params: Record<string, unknown> = { cardIndex };
      if (targetIndex !== undefined) {
        params['targetIndex'] = targetIndex;
      }
      const updates = applyAction('PLAY_CARD', params, turnCounter++);
      set(updates);
    },

    endTurn: () => {
      const updates = applyAction('END_TURN', {}, turnCounter++);
      set(updates);
    },

    addCardToDeck: (card: CardDef) => {
      const updates = applyAction('SELECT_CARD_REWARD', { cardId: card.id }, turnCounter++);
      set(updates);
    },

    removeCardFromDeck: (cardId: string) => {
      if (!engine) return;
      const updates = applyAction('SKIP_CARD_REWARD', { cardId }, turnCounter++);
      set(updates);
    },

    upgradeCard: (cardId: string) => {
      const updates = applyAction('REST_UPGRADE', { cardId }, turnCounter++);
      set(updates);
    },

    buyItem: (item: { itemType: string; cardId?: string; relicId?: string }, cost: number) => {
      const params: Record<string, unknown> = {
        cost,
        itemType: item.itemType,
      };
      if (item.cardId) {
        params['cardId'] = item.cardId;
      }
      if (item.relicId) {
        params['relicId'] = item.relicId;
      }
      const updates = applyAction('BUY_ITEM', params, turnCounter++);
      set(updates);
    },

    restHeal: () => {
      const updates = applyAction('REST_HEAL', {}, turnCounter++);
      set(updates);
    },

    restUpgrade: (cardId: string) => {
      const updates = applyAction('REST_UPGRADE', { cardId }, turnCounter++);
      set(updates);
    },

    selectEventChoice: (choiceIndex: number) => {
      const updates = applyAction('SELECT_EVENT_CHOICE', { choiceIndex }, turnCounter++);
      set(updates);
    },

    endRun: () => {
      engine = null;
      turnCounter = 0;
      set({
        mode: null,
        seed: '',
        contentVersion: '',
        status: 'ended',
        player: { ...DEFAULT_PLAYER },
        combat: null,
        map: null,
        currentNodeId: null,
        visitedNodeIds: [],
        deck: [],
        floor: 0,
        act: 1,
        score: 0,
        gameOver: false,
        won: false,
      });
    },
  };
});
