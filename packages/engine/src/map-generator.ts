import type { MapLayout, MapNode, NodeType } from './types';
import type { PRNG } from './prng';

const ACTS = 3;
const FLOORS_PER_ACT = 5;
const MIN_NODES_PER_FLOOR = 2;
const MAX_NODES_PER_FLOOR = 4;

function pickNodeType(
  prng: PRNG,
  floor: number,
  actFloor: number,
  totalFloors: number,
): NodeType {
  if (floor === totalFloors - 1) {
    return 'boss';
  }

  if (actFloor === 0) {
    return 'combat';
  }

  if ((floor + 1) % 4 === 0) {
    return 'shop';
  }

  if ((floor + 1) % 3 === 0) {
    return 'rest';
  }

  const roll = prng.next();

  if (roll < 0.02) {
    return 'treasure';
  }
  if (roll < 0.12) {
    return 'elite';
  }
  if (roll < 0.27) {
    return 'event';
  }

  return 'combat';
}

export function generateMap(
  seed: string,
  contentVersion: string,
  prng: PRNG,
): MapLayout {
  const totalFloors = ACTS * FLOORS_PER_ACT;
  const nodes: MapNode[] = [];

  for (let act = 0; act < ACTS; act++) {
    for (let af = 0; af < FLOORS_PER_ACT; af++) {
      const floor = act * FLOORS_PER_ACT + af;
      const isLastFloorOfAct = af === FLOORS_PER_ACT - 1;

      let nodeCount: number;
      if (isLastFloorOfAct) {
        nodeCount = 1;
      } else {
        nodeCount = prng.nextInt(MIN_NODES_PER_FLOOR, MAX_NODES_PER_FLOOR);
      }

      for (let x = 0; x < nodeCount; x++) {
        let nodeType: NodeType;
        if (isLastFloorOfAct) {
          nodeType = 'boss';
        } else {
          nodeType = pickNodeType(prng, floor, af, totalFloors);
        }

        const node: MapNode = {
          id: `node_${floor}_${x}`,
          floor,
          type: nodeType,
          x,
          y: floor,
          connections: [],
        };
        nodes.push(node);
      }
    }
  }

  for (let floor = 0; floor < totalFloors - 1; floor++) {
    const currentFloorNodes = nodes.filter((n) => n.floor === floor);
    const nextFloorNodes = nodes.filter((n) => n.floor === floor + 1);

    if (nextFloorNodes.length === 0) continue;

    for (const node of currentFloorNodes) {
      const connectionCount = Math.min(
        prng.nextInt(1, 2),
        nextFloorNodes.length,
      );
      const available = [...nextFloorNodes];

      for (let c = 0; c < connectionCount && available.length > 0; c++) {
        const idx = prng.nextInt(0, available.length - 1);
        node.connections.push(available[idx].id);
        available.splice(idx, 1);
      }
    }

    for (const nextNode of nextFloorNodes) {
      const hasIncoming = currentFloorNodes.some((n) =>
        n.connections.includes(nextNode.id),
      );
      if (!hasIncoming && currentFloorNodes.length > 0) {
        const randomParent =
          currentFloorNodes[prng.nextInt(0, currentFloorNodes.length - 1)];
        if (!randomParent.connections.includes(nextNode.id)) {
          randomParent.connections.push(nextNode.id);
        }
      }
    }
  }

  const startNodeIds = nodes
    .filter((n) => n.floor === 0)
    .map((n) => n.id);

  const bossNodes = nodes.filter((n) => n.type === 'boss');
  const lastBoss = bossNodes.length > 0
    ? bossNodes[bossNodes.length - 1].id
    : nodes[nodes.length - 1].id;

  return {
    nodes,
    startNodeIds,
    bossNodeId: lastBoss,
  };
}
