import type { EngineState, ScoreBreakdown } from './types';

export function computeScore(state: EngineState): ScoreBreakdown {
  const { floor, player, map, visitedNodeIds, won } = state;

  let kills = 0;
  let elites = 0;
  let bosses = 0;

  for (const nodeId of visitedNodeIds) {
    const node = map.nodes.find((n) => n.id === nodeId);
    if (!node) continue;
    if (node.type === 'combat') kills++;
    if (node.type === 'elite') elites++;
    if (node.type === 'boss') bosses++;
  }

  const floorBonus = floor * 5;
  const killBonus = kills * 10;
  const eliteBonus = elites * 20;
  const bossBonus = bosses * 50;
  const goldBonus = Math.floor(player.gold / 10);
  const winBonus = won ? 200 : 0;
  const total = floorBonus + killBonus + eliteBonus + bossBonus + goldBonus + winBonus;

  return {
    floorBonus,
    killBonus,
    eliteBonus,
    bossBonus,
    goldBonus,
    winBonus,
    total,
  };
}
