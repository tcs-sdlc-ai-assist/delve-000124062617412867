import React, { useMemo, useCallback, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { useGameStore } from '../../state/gameStore';
import { MapNode } from './MapNode';
import { MapPath } from './MapPath';
import { MapLegend } from './MapLegend';
import type { MapNodeState } from './MapNode';
import type { MapNode as MapNodeType } from '../../types/game';

/** Padding around the SVG content */
const SVG_PADDING = 60;
const NODE_SPACING_Y = 100;

/**
 * Derive the visual state of each node based on game state.
 */
function getNodeState(
  node: MapNodeType,
  currentNodeId: string | null,
  visitedNodeIds: string[],
  availableIds: Set<string>,
): MapNodeState {
  if (node.id === currentNodeId) return 'current';
  if (visitedNodeIds.includes(node.id)) return 'visited';
  if (availableIds.has(node.id)) return 'available';
  return 'locked';
}

/**
 * Main map screen showing the branching dungeon map.
 * Renders an SVG with MapNode and MapPath components.
 * Scrollable vertically for tall maps.
 */
export const MapView: React.FC = () => {
  const map = useGameStore((s) => s.map);
  const currentNodeId = useGameStore((s) => s.currentNodeId);
  const visitedNodeIds = useGameStore((s) => s.visitedNodeIds);
  const floor = useGameStore((s) => s.floor);
  const selectNode = useGameStore((s) => s.selectNode);

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Compute available node IDs
  const availableIds = useMemo<Set<string>>(() => {
    if (!map) return new Set();

    // If no current node, start nodes are available
    if (!currentNodeId) {
      return new Set(
        map.startNodeIds.filter((id) => !visitedNodeIds.includes(id)),
      );
    }

    // Otherwise, the current node's connections are available (if not visited)
    const currentNode = map.nodes.find((n) => n.id === currentNodeId);
    if (!currentNode) return new Set();

    return new Set(
      currentNode.connections.filter((id) => !visitedNodeIds.includes(id)),
    );
  }, [map, currentNodeId, visitedNodeIds]);

  // Build a lookup for nodes by id
  const nodeById = useMemo(() => {
    if (!map) return new Map<string, MapNodeType>();
    const lookup = new Map<string, MapNodeType>();
    for (const node of map.nodes) {
      lookup.set(node.id, node);
    }
    return lookup;
  }, [map]);

  // Compute SVG dimensions from node positions
  const { svgWidth, svgHeight } = useMemo(() => {
    if (!map || map.nodes.length === 0) {
      return { svgWidth: 400, svgHeight: 600 };
    }
    let maxX = 0;
    let maxY = 0;
    for (const node of map.nodes) {
      if (node.x > maxX) maxX = node.x;
      if (node.y > maxY) maxY = node.y;
    }
    return {
      svgWidth: maxX + SVG_PADDING * 2,
      svgHeight: maxY + SVG_PADDING * 2,
    };
  }, [map]);

  // Collect all edges (deduplicated)
  const edges = useMemo(() => {
    if (!map) return [];
    const edgeSet = new Set<string>();
    const result: {
      fromId: string;
      toId: string;
      from: { x: number; y: number };
      to: { x: number; y: number };
      visited: boolean;
    }[] = [];

    for (const node of map.nodes) {
      for (const connId of node.connections) {
        const edgeKey =
          node.id < connId ? `${node.id}-${connId}` : `${connId}-${node.id}`;
        if (edgeSet.has(edgeKey)) continue;
        edgeSet.add(edgeKey);

        const target = nodeById.get(connId);
        if (!target) continue;

        // An edge is visited if both endpoints have been visited or one is current
        const fromVisited =
          visitedNodeIds.includes(node.id) || node.id === currentNodeId;
        const toVisited =
          visitedNodeIds.includes(connId) || connId === currentNodeId;

        result.push({
          fromId: node.id,
          toId: connId,
          from: { x: node.x, y: node.y },
          to: { x: target.x, y: target.y },
          visited: fromVisited && toVisited,
        });
      }
    }
    return result;
  }, [map, nodeById, visitedNodeIds, currentNodeId]);

  // Handle node selection
  const handleSelectNode = useCallback(
    (nodeId: string) => {
      selectNode(nodeId);
    },
    [selectNode],
  );

  // Keyboard navigation: arrow keys to move between available nodes
  const availableNodeIds = useMemo(
    () => Array.from(availableIds),
    [availableIds],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (availableNodeIds.length === 0) return;

      const focusedElement = document.activeElement;
      const currentFocusId = focusedElement?.getAttribute('data-node-id');

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const currentIndex = currentFocusId
          ? availableNodeIds.indexOf(currentFocusId)
          : -1;
        const nextIndex = (currentIndex + 1) % availableNodeIds.length;
        const nextNodeEl = containerRef.current?.querySelector(
          `[data-node-id="${availableNodeIds[nextIndex]}"]`,
        ) as HTMLElement | null;
        nextNodeEl?.focus();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const currentIndex = currentFocusId
          ? availableNodeIds.indexOf(currentFocusId)
          : 0;
        const prevIndex =
          (currentIndex - 1 + availableNodeIds.length) %
          availableNodeIds.length;
        const prevNodeEl = containerRef.current?.querySelector(
          `[data-node-id="${availableNodeIds[prevIndex]}"]`,
        ) as HTMLElement | null;
        prevNodeEl?.focus();
      }
    },
    [availableNodeIds],
  );

  // Auto-scroll to current floor on mount / floor change
  useEffect(() => {
    if (!containerRef.current || !map) return;

    const currentNode = currentNodeId
      ? nodeById.get(currentNodeId)
      : null;

    if (currentNode) {
      const scrollTarget = currentNode.y - containerRef.current.clientHeight / 2;
      containerRef.current.scrollTo({
        top: Math.max(0, scrollTarget),
        behavior: 'smooth',
      });
    }
  }, [currentNodeId, nodeById, map]);

  if (!map) {
    return (
      <div className="flex items-center justify-center h-full text-foreground-muted dark:text-foreground-muted-dark">
        <p className="text-lg">No map available</p>
      </div>
    );
  }

  return (
    <div
      className="relative flex flex-col h-full w-full overflow-hidden"
      role="region"
      aria-label="Dungeon map"
    >
      {/* Floor indicator */}
      <div
        className={clsx(
          'absolute top-4 left-4 z-10',
          'px-3 py-1.5 rounded-pill',
          'bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-md',
          'border border-border dark:border-border-dark',
          'shadow-soft',
          'text-sm font-semibold text-foreground dark:text-foreground-dark',
        )}
      >
        Floor{' '}
        <span className="text-primary-500 dark:text-primary-400">{floor}</span>
      </div>

      {/* Scrollable map container */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-auto"
        onKeyDown={handleKeyDown}
      >
        <div className="flex justify-center min-h-full py-4">
          <svg
            ref={svgRef}
            width={svgWidth}
            height={svgHeight}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="block"
            role="img"
            aria-label={`Dungeon map with ${map.nodes.length} nodes across multiple floors`}
          >
            {/* Background gradient */}
            <defs>
              <radialGradient id="map-bg-glow" cx="50%" cy="30%" r="60%">
                <stop offset="0%" stopColor="var(--primary-500)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect
              width={svgWidth}
              height={svgHeight}
              fill="url(#map-bg-glow)"
            />

            {/* Paths (rendered below nodes) */}
            <g aria-hidden="true">
              {edges.map((edge) => (
                <MapPath
                  key={`${edge.fromId}-${edge.toId}`}
                  from={edge.from}
                  to={edge.to}
                  visited={edge.visited}
                />
              ))}
            </g>

            {/* Nodes */}
            <g>
              {map.nodes.map((node) => {
                const state = getNodeState(
                  node,
                  currentNodeId,
                  visitedNodeIds,
                  availableIds,
                );
                return (
                  <MapNode
                    key={node.id}
                    id={node.id}
                    type={node.type}
                    floor={node.floor}
                    x={node.x}
                    y={node.y}
                    state={state}
                    onSelect={state === 'available' ? handleSelectNode : undefined}
                  />
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      {/* Legend */}
      <MapLegend />
    </div>
  );
};

export default MapView;
