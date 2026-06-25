import type {
  ContentData,
  EngineState,
  ActionLogEntry,
  MapLayout,
  MapNode,
  CardDef,
} from './types';
import { seedPRNG } from './prng';
import type { PRNG } from './prng';
import { validateAction } from './validator';
import { initCombat, playCard, endPlayerTurn, startPlayerTurn, checkCombatEnd } from './combat';
import { createStarterDeck, addCardToDeck, upgradeCard } from './deck';
import { computeScore } from './scoring';

function generateMap(prng: PRNG, _floor: number): MapLayout {
  const floors = 15;
  const nodesPerFloor = 3;
  const nodes: MapNode[] = [];
  const nodeTypes: Array<'combat' | 'elite' | 'event' | 'shop' | 'rest' | 'treasure'> = [
    'combat',
    'combat',
    'elite',
    'event',
    'shop',
    'rest',
  ];

  for (let f = 0; f < floors; f++) {
    for (let x = 0; x < nodesPerFloor; x++) {
      const typeIndex = prng.nextInt(0, nodeTypes.length - 1);
      let nodeType: MapNode['type'];
      if (f === floors - 1) {
        nodeType = 'boss';
      } else if (f === 0) {
        nodeType = 'combat';
      } else {
        nodeType = nodeTypes[typeIndex];
      }

      const node: MapNode = {
        id: `node_${f}_${x}`,
        floor: f,
        type: nodeType,
        x,
        y: f,
        connections: [],
      };
      nodes.push(node);
    }
  }

  for (let f = 0; f < floors - 1; f++) {
    const currentFloorNodes = nodes.filter((n) => n.floor === f);
    const nextFloorNodes = nodes.filter((n) => n.floor === f + 1);

    for (const node of currentFloorNodes) {
      const connectionCount = Math.min(prng.nextInt(1, 2), nextFloorNodes.length);
      const available = [...nextFloorNodes];
      for (let c = 0; c < connectionCount && available.length > 0; c++) {
        const idx = prng.nextInt(0, available.length - 1);
        node.connections.push(available[idx].id);
        available.splice(idx, 1);
      }
    }
  }

  const startNodeIds = nodes.filter((n) => n.floor === 0).map((n) => n.id);
  const bossNodes = nodes.filter((n) => n.type === 'boss');
  const bossNodeId = bossNodes.length > 0 ? bossNodes[0].id : nodes[nodes.length - 1].id;

  return { nodes, startNodeIds, bossNodeId };
}

function createInitialState(
  content: ContentData,
  seed: string,
  contentVersion: string,
  prng: PRNG,
): EngineState {
  const deck = createStarterDeck(content);
  const map = generateMap(prng, 0);

  return {
    mode: 'daily',
    seed,
    contentVersion,
    player: {
      hp: 80,
      maxHp: 80,
      block: 0,
      energy: 3,
      maxEnergy: 3,
      gold: 99,
      relics: [],
    },
    combat: null,
    map,
    currentNodeId: null,
    visitedNodeIds: [],
    deck,
    floor: 0,
    act: 1,
    actionLog: [],
    score: 0,
    gameOver: false,
    won: false,
  };
}

export class Engine {
  private state: EngineState;
  private content: ContentData;
  private prng: PRNG;

  constructor(content: ContentData, seed: string, contentVersion: string) {
    this.content = content;
    this.prng = seedPRNG(seed);
    this.state = createInitialState(content, seed, contentVersion, this.prng);
  }

  getCurrentState(): EngineState {
    return this.state;
  }

  getActionLog(): ActionLogEntry[] {
    return this.state.actionLog;
  }

  applyAction(action: ActionLogEntry): EngineState {
    if (!validateAction(this.state, action)) {
      throw new Error(`Invalid action: ${action.action}`);
    }

    const newLog = [...this.state.actionLog, action];

    switch (action.action) {
      case 'START_RUN': {
        this.state = {
          ...this.state,
          actionLog: newLog,
        };
        break;
      }

      case 'SELECT_NODE': {
        const nodeId = action.params['nodeId'] as string;
        const node = this.state.map.nodes.find((n) => n.id === nodeId)!;

        this.state = {
          ...this.state,
          currentNodeId: nodeId,
          visitedNodeIds: [...this.state.visitedNodeIds, nodeId],
          floor: node.floor,
          actionLog: newLog,
        };

        if (node.type === 'combat' || node.type === 'elite' || node.type === 'boss') {
          const enemies = this.resolveEnemies(node);
          const combat = initCombat(this.state, enemies, this.prng);
          this.state = {
            ...this.state,
            combat,
            actionLog: newLog,
          };
          this.state = startPlayerTurn(this.state, this.prng);
        }
        break;
      }

      case 'START_COMBAT': {
        const currentNode = this.state.map.nodes.find(
          (n) => n.id === this.state.currentNodeId,
        );
        if (currentNode) {
          const enemies = this.resolveEnemies(currentNode);
          const combat = initCombat(this.state, enemies, this.prng);
          this.state = {
            ...this.state,
            combat,
            actionLog: newLog,
          };
          this.state = startPlayerTurn(this.state, this.prng);
        }
        break;
      }

      case 'PLAY_CARD': {
        const cardIndex = action.params['cardIndex'] as number;
        const targetIndex = action.params['targetIndex'] as number | undefined;
        this.state = playCard(this.state, cardIndex, targetIndex);
        this.state = { ...this.state, actionLog: newLog };

        const result = checkCombatEnd(this.state);
        if (result.ended) {
          this.handleCombatEnd(result.won);
        }
        break;
      }

      case 'END_TURN': {
        this.state = endPlayerTurn(this.state);
        this.state = { ...this.state, actionLog: newLog };

        const result = checkCombatEnd(this.state);
        if (result.ended) {
          this.handleCombatEnd(result.won);
        } else {
          this.state = startPlayerTurn(this.state, this.prng);
        }
        break;
      }

      case 'SELECT_CARD_REWARD': {
        const cardId = action.params['cardId'] as string;
        const card = this.content.cards.find((c) => c.id === cardId);
        if (card) {
          this.state = {
            ...this.state,
            deck: addCardToDeck(this.state.deck, { ...card }),
            actionLog: newLog,
          };
        } else {
          this.state = { ...this.state, actionLog: newLog };
        }
        break;
      }

      case 'SKIP_CARD_REWARD': {
        this.state = { ...this.state, actionLog: newLog };
        break;
      }

      case 'BUY_ITEM': {
        const cost = (action.params['cost'] as number) ?? 0;
        const itemType = action.params['itemType'] as string | undefined;

        if (itemType === 'card') {
          const cardId = action.params['cardId'] as string;
          const card = this.content.cards.find((c) => c.id === cardId);
          if (card) {
            this.state = {
              ...this.state,
              player: {
                ...this.state.player,
                gold: this.state.player.gold - cost,
              },
              deck: addCardToDeck(this.state.deck, { ...card }),
              actionLog: newLog,
            };
          }
        } else if (itemType === 'relic') {
          const relicId = action.params['relicId'] as string;
          const relic = this.content.relics.find((r) => r.id === relicId);
          if (relic) {
            this.state = {
              ...this.state,
              player: {
                ...this.state.player,
                gold: this.state.player.gold - cost,
                relics: [...this.state.player.relics, { ...relic }],
              },
              actionLog: newLog,
            };
          }
        } else {
          this.state = {
            ...this.state,
            player: {
              ...this.state.player,
              gold: this.state.player.gold - cost,
            },
            actionLog: newLog,
          };
        }
        break;
      }

      case 'REST_HEAL': {
        const healAmount = Math.floor(this.state.player.maxHp * 0.3);
        this.state = {
          ...this.state,
          player: {
            ...this.state.player,
            hp: Math.min(this.state.player.hp + healAmount, this.state.player.maxHp),
          },
          actionLog: newLog,
        };
        break;
      }

      case 'REST_UPGRADE': {
        const cardId = action.params['cardId'] as string;
        this.state = {
          ...this.state,
          deck: upgradeCard(this.state.deck, cardId, this.content),
          actionLog: newLog,
        };
        break;
      }

      case 'SELECT_EVENT_CHOICE': {
        this.state = { ...this.state, actionLog: newLog };
        break;
      }

      default:
        throw new Error(`Unknown action: ${action.action}`);
    }

    const breakdown = computeScore(this.state);
    this.state = { ...this.state, score: breakdown.total };

    return this.state;
  }

  private resolveEnemies(node: MapNode): import('./types').EnemyDef[] {
    if (node.type === 'boss') {
      if (this.content.bosses.length > 0) {
        const idx = this.prng.nextInt(0, this.content.bosses.length - 1);
        return [this.content.bosses[idx]];
      }
    }

    if (node.type === 'elite') {
      const elites = this.content.enemies.filter((e) => e.hp >= 40);
      if (elites.length > 0) {
        const idx = this.prng.nextInt(0, elites.length - 1);
        return [elites[idx]];
      }
    }

    const count = this.prng.nextInt(1, 3);
    const enemies: import('./types').EnemyDef[] = [];
    for (let i = 0; i < count; i++) {
      const idx = this.prng.nextInt(0, this.content.enemies.length - 1);
      enemies.push(this.content.enemies[idx]);
    }
    return enemies;
  }

  private handleCombatEnd(won: boolean): void {
    if (won) {
      const goldReward = this.prng.nextInt(10, 30);
      this.state = {
        ...this.state,
        combat: null,
        player: {
          ...this.state.player,
          gold: this.state.player.gold + goldReward,
          block: 0,
        },
      };

      const currentNode = this.state.map.nodes.find(
        (n) => n.id === this.state.currentNodeId,
      );
      if (currentNode && currentNode.type === 'boss') {
        this.state = {
          ...this.state,
          gameOver: true,
          won: true,
        };
      }
    } else {
      this.state = {
        ...this.state,
        combat: null,
        gameOver: true,
        won: false,
      };
    }
  }
}

export function createEngine(
  content: ContentData,
  seed: string,
  contentVersion: string,
): Engine {
  return new Engine(content, seed, contentVersion);
}
