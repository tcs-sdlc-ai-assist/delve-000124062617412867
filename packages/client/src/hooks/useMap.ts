import { useCallback, useMemo } from 'react';
import type { MapLayout, MapNode } from '@delve/engine';
import { useGameStore } from '../state/gameStore';

interface UseMapReturn {
  map: MapLayout | null;
  currentNode: MapNode | null;
  availableNodes: MapNode[];
  selectNode: (nodeId: string) => void;
  canSelectNode: (nodeId: string) => boolean;
}

export function useMap(): UseMapReturn {
  const map = useGameStore((s) => s.map);
  const currentNodeId = useGameStore((s) => s.currentNodeId);
  const visitedNodeIds = useGameStore((s) => s.visitedNodeIds);
  const selectNodeAction = useGameStore((s) => s.selectNode);

  const currentNode = useMemo((): MapNode | null => {
    if (!map || !currentNodeId) return null;
    return map.nodes.find((n) => n.id === currentNodeId) ?? null;
  }, [map, currentNodeId]);

  const availableNodes = useMemo((): MapNode[] => {
    if (!map) return [];

    // If no node selected yet, start nodes are available
    if (!currentNodeId) {
      return map.nodes.filter((n) => map.startNodeIds.includes(n.id));
    }

    // Otherwise, connected nodes from the current node that haven't been visited
    const current = map.nodes.find((n) => n.id === currentNodeId);
    if (!current) return [];

    return map.nodes.filter(
      (n) => current.connections.includes(n.id) && !visitedNodeIds.includes(n.id),
    );
  }, [map, currentNodeId, visitedNodeIds]);

  const canSelectNode = useCallback(
    (nodeId: string): boolean => {
      return availableNodes.some((n) => n.id === nodeId);
    },
    [availableNodes],
  );

  const selectNode = useCallback(
    (nodeId: string) => {
      if (!canSelectNode(nodeId)) return;
      selectNodeAction(nodeId);
    },
    [canSelectNode, selectNodeAction],
  );

  return {
    map,
    currentNode,
    availableNodes,
    selectNode,
    canSelectNode,
  };
}
