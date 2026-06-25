import type {
  EngineState,
  CombatState,
  EnemyDef,
  EnemyInstance,
  StatusEffect,
} from './types';
import type { PRNG } from './prng';
import { drawCards, discardHand } from './deck';

export function initCombat(
  state: EngineState,
  enemies: EnemyDef[],
  prng: PRNG,
): CombatState {
  const enemyInstances: EnemyInstance[] = enemies.map((def, idx) => ({
    id: `enemy_${idx}`,
    def,
    hp: def.hp,
    maxHp: def.hp,
    block: 0,
    intentIndex: 0,
    statusEffects: [],
  }));

  const shuffledDeck = prng.shuffle([...state.deck]);

  const combat: CombatState = {
    enemies: enemyInstances,
    hand: [],
    drawPile: shuffledDeck,
    discardPile: [],
    exhaustPile: [],
    turn: 0,
  };

  return combat;
}

function applyStatusDamageModifier(
  baseDamage: number,
  effects: StatusEffect[],
  isAttacker: boolean,
): number {
  let damage = baseDamage;
  for (const effect of effects) {
    if (effect.id === 'strength') {
      damage += effect.stacks;
    }
    if (effect.id === 'weak' && isAttacker) {
      damage = Math.floor(damage * 0.75);
    }
  }
  return Math.max(0, damage);
}

function applyStatusBlockModifier(
  baseBlock: number,
  effects: StatusEffect[],
): number {
  let block = baseBlock;
  for (const effect of effects) {
    if (effect.id === 'dexterity') {
      block += effect.stacks;
    }
    if (effect.id === 'frail') {
      block = Math.floor(block * 0.75);
    }
  }
  return Math.max(0, block);
}

function tickStatusEffects(effects: StatusEffect[]): StatusEffect[] {
  return effects
    .map((e) => ({
      ...e,
      duration: e.duration > 0 ? e.duration - 1 : e.duration,
    }))
    .filter((e) => e.duration !== 0 && e.stacks !== 0);
}

function applyDamageToEnemy(
  enemy: EnemyInstance,
  rawDamage: number,
): EnemyInstance {
  let remaining = rawDamage;
  let block = enemy.block;
  if (block > 0) {
    if (remaining <= block) {
      block -= remaining;
      remaining = 0;
    } else {
      remaining -= block;
      block = 0;
    }
  }
  return {
    ...enemy,
    hp: Math.max(0, enemy.hp - remaining),
    block,
  };
}

function applyDamageToPlayer(
  state: EngineState,
  rawDamage: number,
): EngineState {
  let remaining = rawDamage;
  let block = state.player.block;
  if (block > 0) {
    if (remaining <= block) {
      block -= remaining;
      remaining = 0;
    } else {
      remaining -= block;
      block = 0;
    }
  }
  return {
    ...state,
    player: {
      ...state.player,
      hp: Math.max(0, state.player.hp - remaining),
      block,
    },
  };
}

export function playCard(
  state: EngineState,
  cardIndex: number,
  targetIndex?: number,
): EngineState {
  if (!state.combat) return state;

  const combat = state.combat;
  const card = combat.hand[cardIndex];
  if (!card) return state;
  if (card.cost > state.player.energy) return state;

  let newState: EngineState = {
    ...state,
    player: {
      ...state.player,
      energy: state.player.energy - card.cost,
    },
  };

  let newEnemies = [...combat.enemies];

  if (card.damage !== undefined && card.damage > 0) {
    const target = targetIndex !== undefined ? targetIndex : 0;
    if (target >= 0 && target < newEnemies.length) {
      const playerEffects = getPlayerStatusEffects(newState);
      const effectiveDamage = applyStatusDamageModifier(card.damage, playerEffects, true);
      newEnemies = newEnemies.map((e, i) =>
        i === target ? applyDamageToEnemy(e, effectiveDamage) : e,
      );
    }
  }

  if (card.block !== undefined && card.block > 0) {
    const playerEffects = getPlayerStatusEffects(newState);
    const effectiveBlock = applyStatusBlockModifier(card.block, playerEffects);
    newState = {
      ...newState,
      player: {
        ...newState.player,
        block: newState.player.block + effectiveBlock,
      },
    };
  }

  if (card.effects) {
    for (const effect of card.effects) {
      if (card.type === 'attack' || card.type === 'skill') {
        const target = targetIndex !== undefined ? targetIndex : 0;
        if (target >= 0 && target < newEnemies.length) {
          newEnemies = newEnemies.map((e, i) => {
            if (i !== target) return e;
            const existing = e.statusEffects.find((s) => s.id === effect.id);
            if (existing) {
              return {
                ...e,
                statusEffects: e.statusEffects.map((s) =>
                  s.id === effect.id
                    ? { ...s, stacks: s.stacks + effect.stacks, duration: effect.duration }
                    : s,
                ),
              };
            }
            return {
              ...e,
              statusEffects: [...e.statusEffects, { ...effect }],
            };
          });
        }
      }
    }
  }

  const newHand = combat.hand.filter((_, i) => i !== cardIndex);
  const newDiscard = [...combat.discardPile, card];

  newState = {
    ...newState,
    combat: {
      ...combat,
      enemies: newEnemies,
      hand: newHand,
      discardPile: newDiscard,
    },
  };

  return newState;
}

function getPlayerStatusEffects(_state: EngineState): StatusEffect[] {
  return [];
}

export function endPlayerTurn(state: EngineState): EngineState {
  if (!state.combat) return state;

  let combat = discardHand(state.combat);
  let newState: EngineState = { ...state, combat };

  for (const enemy of combat.enemies) {
    if (enemy.hp <= 0) continue;

    const intent = enemy.def.intents[enemy.intentIndex % enemy.def.intents.length];

    if (intent.type === 'attack') {
      const effectiveDamage = applyStatusDamageModifier(
        intent.value,
        enemy.statusEffects,
        true,
      );
      const times = intent.repeat ?? 1;
      for (let r = 0; r < times; r++) {
        newState = applyDamageToPlayer(newState, effectiveDamage);
      }
    }

    if (intent.type === 'defend') {
      combat = {
        ...newState.combat!,
        enemies: newState.combat!.enemies.map((e) =>
          e.id === enemy.id ? { ...e, block: e.block + intent.value } : e,
        ),
      };
      newState = { ...newState, combat };
    }

    if (intent.type === 'buff') {
      combat = {
        ...newState.combat!,
        enemies: newState.combat!.enemies.map((e) => {
          if (e.id !== enemy.id) return e;
          const existing = e.statusEffects.find((s) => s.id === 'strength');
          if (existing) {
            return {
              ...e,
              statusEffects: e.statusEffects.map((s) =>
                s.id === 'strength'
                  ? { ...s, stacks: s.stacks + intent.value }
                  : s,
              ),
            };
          }
          return {
            ...e,
            statusEffects: [
              ...e.statusEffects,
              { id: 'strength', name: 'Strength', stacks: intent.value, duration: -1 },
            ],
          };
        }),
      };
      newState = { ...newState, combat };
    }

    if (intent.type === 'debuff') {
      const debuffEffect: StatusEffect = {
        id: 'weak',
        name: 'Weak',
        stacks: intent.value,
        duration: intent.value,
      };
      const playerEffects = getPlayerStatusEffects(newState);
      const existing = playerEffects.find((s) => s.id === debuffEffect.id);
      if (existing) {
        existing.stacks += debuffEffect.stacks;
        existing.duration = debuffEffect.duration;
      }
    }
  }

  combat = newState.combat!;
  const advancedEnemies = combat.enemies.map((e) => ({
    ...e,
    intentIndex: e.intentIndex + 1,
    block: 0,
    statusEffects: tickStatusEffects(e.statusEffects),
  }));

  newState = {
    ...newState,
    combat: {
      ...combat,
      enemies: advancedEnemies,
    },
    player: {
      ...newState.player,
      block: 0,
    },
  };

  return newState;
}

export function startPlayerTurn(state: EngineState, prng: PRNG): EngineState {
  if (!state.combat) return state;

  const combat: CombatState = {
    ...state.combat,
    turn: state.combat.turn + 1,
  };

  const drawn = drawCards(combat, 5, prng);

  return {
    ...state,
    player: {
      ...state.player,
      energy: state.player.maxEnergy,
    },
    combat: drawn,
  };
}

export function checkCombatEnd(state: EngineState): { ended: boolean; won: boolean } {
  if (!state.combat) return { ended: true, won: false };

  if (state.player.hp <= 0) {
    return { ended: true, won: false };
  }

  const allDead = state.combat.enemies.every((e) => e.hp <= 0);
  if (allDead) {
    return { ended: true, won: true };
  }

  return { ended: false, won: false };
}
