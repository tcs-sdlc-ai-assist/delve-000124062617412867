import type { ContentData, CardDef, RelicDef, EnemyDef } from './types';

const attacks: CardDef[] = [
  {
    id: 'strike',
    name: 'Strike',
    type: 'attack',
    cost: 1,
    damage: 6,
    description: 'Deal 6 damage.',
    upgraded: false,
  },
  {
    id: 'heavy_blow',
    name: 'Heavy Blow',
    type: 'attack',
    cost: 2,
    damage: 12,
    description: 'Deal 12 damage.',
    upgraded: false,
  },
  {
    id: 'cleave',
    name: 'Cleave',
    type: 'attack',
    cost: 1,
    damage: 8,
    description: 'Deal 8 damage to ALL enemies.',
    upgraded: false,
  },
  {
    id: 'whirlwind',
    name: 'Whirlwind',
    type: 'attack',
    cost: 2,
    damage: 5,
    description: 'Deal 5 damage to ALL enemies 3 times.',
    upgraded: false,
  },
  {
    id: 'rampage',
    name: 'Rampage',
    type: 'attack',
    cost: 1,
    damage: 8,
    description: 'Deal 8 damage. Damage increases by 5 each time this card is played.',
    upgraded: false,
  },
];

const skills: CardDef[] = [
  {
    id: 'defend',
    name: 'Defend',
    type: 'skill',
    cost: 1,
    block: 5,
    description: 'Gain 5 Block.',
    upgraded: false,
  },
  {
    id: 'dodge',
    name: 'Dodge',
    type: 'skill',
    cost: 1,
    block: 4,
    description: 'Gain 4 Block. Draw 1 card.',
    upgraded: false,
  },
  {
    id: 'fortify',
    name: 'Fortify',
    type: 'skill',
    cost: 1,
    block: 8,
    description: 'Gain 8 Block.',
    upgraded: false,
  },
  {
    id: 'heal',
    name: 'Heal',
    type: 'skill',
    cost: 1,
    block: 0,
    description: 'Heal 6 HP.',
    upgraded: false,
  },
  {
    id: 'prepare',
    name: 'Prepare',
    type: 'skill',
    cost: 0,
    description: 'Draw 2 cards.',
    upgraded: false,
  },
];

const powers: CardDef[] = [
  {
    id: 'strength_up',
    name: 'Strength Up',
    type: 'power',
    cost: 1,
    description: 'Gain 2 Strength.',
    effects: [{ id: 'strength', name: 'Strength', stacks: 2, duration: -1 }],
    upgraded: false,
  },
  {
    id: 'iron_will',
    name: 'Iron Will',
    type: 'power',
    cost: 2,
    description: 'Gain 3 Block at the start of each turn.',
    upgraded: false,
  },
  {
    id: 'thorns',
    name: 'Thorns',
    type: 'power',
    cost: 1,
    description: 'Whenever you are attacked, deal 3 damage back.',
    upgraded: false,
  },
  {
    id: 'regeneration',
    name: 'Regeneration',
    type: 'power',
    cost: 1,
    description: 'Heal 3 HP at the end of each turn.',
    upgraded: false,
  },
  {
    id: 'battle_cry',
    name: 'Battle Cry',
    type: 'power',
    cost: 1,
    description: 'Draw 1 additional card each turn.',
    upgraded: false,
  },
];

const bash: CardDef = {
  id: 'bash',
  name: 'Bash',
  type: 'attack',
  cost: 2,
  damage: 8,
  description: 'Deal 8 damage. Apply 2 Vulnerable.',
  effects: [{ id: 'vulnerable', name: 'Vulnerable', stacks: 2, duration: 2 }],
  upgraded: false,
};

const relics: RelicDef[] = [
  {
    id: 'burning_blood',
    name: 'Burning Blood',
    description: 'At the end of combat, heal 6 HP.',
    rarity: 'common',
  },
  {
    id: 'anchor',
    name: 'Anchor',
    description: 'Start each combat with 10 Block.',
    rarity: 'common',
  },
  {
    id: 'horn_cleat',
    name: 'Horn Cleat',
    description: 'At the start of your 2nd turn, gain 14 Block.',
    rarity: 'uncommon',
  },
  {
    id: 'bag_of_marbles',
    name: 'Bag of Marbles',
    description: 'At the start of each combat, apply 1 Vulnerable to ALL enemies.',
    rarity: 'uncommon',
  },
  {
    id: 'lantern',
    name: 'Lantern',
    description: 'Gain 1 Energy at the start of each combat.',
    rarity: 'rare',
  },
];

const enemies: EnemyDef[] = [
  {
    id: 'slime',
    name: 'Slime',
    hp: 28,
    intents: [
      { type: 'attack', value: 5 },
      { type: 'defend', value: 3 },
      { type: 'attack', value: 8 },
    ],
  },
  {
    id: 'goblin',
    name: 'Goblin',
    hp: 24,
    intents: [
      { type: 'attack', value: 6 },
      { type: 'attack', value: 4 },
      { type: 'buff', value: 1 },
    ],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    hp: 32,
    intents: [
      { type: 'attack', value: 7 },
      { type: 'defend', value: 5 },
      { type: 'attack', value: 10 },
    ],
  },
  {
    id: 'cultist',
    name: 'Cultist',
    hp: 48,
    intents: [
      { type: 'buff', value: 3 },
      { type: 'attack', value: 6 },
      { type: 'attack', value: 6 },
    ],
  },
  {
    id: 'fungus',
    name: 'Fungus',
    hp: 36,
    intents: [
      { type: 'attack', value: 4 },
      { type: 'debuff', value: 2 },
      { type: 'attack', value: 6 },
    ],
  },
];

const bosses: EnemyDef[] = [
  {
    id: 'hexaghost',
    name: 'Hexaghost',
    hp: 250,
    intents: [
      { type: 'attack', value: 2, repeat: 6 },
      { type: 'buff', value: 2 },
      { type: 'attack', value: 12 },
      { type: 'defend', value: 12 },
      { type: 'attack', value: 6, repeat: 2 },
      { type: 'attack', value: 18 },
    ],
  },
  {
    id: 'slime_boss',
    name: 'Slime Boss',
    hp: 140,
    intents: [
      { type: 'attack', value: 35 },
      { type: 'debuff', value: 3 },
      { type: 'attack', value: 35 },
    ],
  },
  {
    id: 'the_guardian',
    name: 'The Guardian',
    hp: 240,
    intents: [
      { type: 'attack', value: 9 },
      { type: 'defend', value: 9 },
      { type: 'attack', value: 32 },
      { type: 'buff', value: 3 },
      { type: 'attack', value: 9 },
      { type: 'attack', value: 14 },
    ],
  },
];

export const DEFAULT_CONTENT: ContentData = {
  cards: [...attacks, ...skills, ...powers, bash],
  relics,
  enemies,
  bosses,
  starterDeck: [
    'strike',
    'strike',
    'strike',
    'strike',
    'strike',
    'defend',
    'defend',
    'defend',
    'defend',
    'bash',
  ],
  contentVersion: '1.0.0',
};
