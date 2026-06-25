import React, { useCallback } from 'react';
import clsx from 'clsx';
import type { NodeType } from '../../types/game';

export type MapNodeState = 'visited' | 'available' | 'locked' | 'current';

export interface MapNodeProps {
  id: string;
  type: NodeType;
  floor: number;
  x: number;
  y: number;
  state: MapNodeState;
  onSelect?: (id: string) => void;
}

const NODE_RADIUS = 22;

/** SVG icon paths per NodeType, drawn within a 24×24 viewBox centered at (0,0) */
const nodeIcons: Record<NodeType, { label: string; path: JSX.Element }> = {
  combat: {
    label: 'Combat',
    path: (
      <path
        d="M7 2l3 5h4l3-5M12 7v10M7 22l5-5 5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  elite: {
    label: 'Elite',
    path: (
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx="12" cy="9" r="4" />
        <path d="M8 9c0-2 1-5 4-7 3 2 4 5 4 7M6 16c0-2 2-4 6-4s6 2 6 4M9 22v-3a3 3 0 016 0v3" />
      </g>
    ),
  },
  event: {
    label: 'Event',
    path: (
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
        <circle cx="12" cy="18" r="0.5" fill="currentColor" />
      </g>
    ),
  },
  shop: {
    label: 'Shop',
    path: (
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 6v2M9 12c0-1.5 1.5-3 3-3s3 1.5 3 3-1.5 2-3 2" />
        <path d="M12 16v1" />
      </g>
    ),
  },
  rest: {
    label: 'Rest',
    path: (
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M12 21c-4 0-7-2-7-5l2-8h10l2 8c0 3-3 5-7 5z" />
        <path d="M9 8V5M12 8V3M15 8V5" />
      </g>
    ),
  },
  treasure: {
    label: 'Treasure',
    path: (
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M4 14h16M12 10v10M7 10V7a5 5 0 0110 0v3" />
      </g>
    ),
  },
  boss: {
    label: 'Boss',
    path: (
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M3 18l3-12 3 5 3-7 3 7 3-5 3 12z" />
        <path d="M3 18h18" />
      </g>
    ),
  },
};

const stateStyles: Record<MapNodeState, string> = {
  visited: 'opacity-50',
  available: '',
  locked: 'opacity-30 cursor-default',
  current: '',
};

const stateFills: Record<MapNodeState, string> = {
  visited: 'fill-foreground-muted/20 dark:fill-foreground-muted-dark/20',
  available: 'fill-primary-600/20 dark:fill-primary-400/20',
  locked: 'fill-foreground-muted/10 dark:fill-foreground-muted-dark/10',
  current: 'fill-primary-500/30 dark:fill-primary-400/30',
};

const stateStrokes: Record<MapNodeState, string> = {
  visited: 'stroke-foreground-muted dark:stroke-foreground-muted-dark',
  available: 'stroke-primary-500 dark:stroke-primary-400',
  locked: 'stroke-foreground-muted/40 dark:stroke-foreground-muted-dark/40',
  current: 'stroke-primary-500 dark:stroke-primary-400',
};

const stateIconColors: Record<MapNodeState, string> = {
  visited: 'text-foreground-muted dark:text-foreground-muted-dark',
  available: 'text-primary-500 dark:text-primary-300',
  locked: 'text-foreground-muted/40 dark:text-foreground-muted-dark/40',
  current: 'text-primary-400 dark:text-primary-300',
};

export const MapNode: React.FC<MapNodeProps> = ({
  id,
  type,
  floor,
  x,
  y,
  state,
  onSelect,
}) => {
  const isInteractive = state === 'available';
  const icon = nodeIcons[type];

  const handleClick = useCallback(() => {
    if (isInteractive && onSelect) {
      onSelect(id);
    }
  }, [isInteractive, onSelect, id]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && isInteractive && onSelect) {
        e.preventDefault();
        onSelect(id);
      }
    },
    [isInteractive, onSelect, id],
  );

  return (
    <g
      className={clsx(
        'transition-all duration-200 ease-out',
        'motion-reduce:transition-none motion-reduce:transform-none',
        stateStyles[state],
        isInteractive && 'cursor-pointer',
      )}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : -1}
      aria-label={`${icon.label} node, floor ${floor}${state === 'current' ? ', current position' : ''}${state === 'visited' ? ', visited' : ''}${state === 'locked' ? ', locked' : ''}${state === 'available' ? ', available' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      data-node-id={id}
      data-node-state={state}
    >
      {/* Pulsing ring for current node */}
      {state === 'current' && (
        <circle
          cx={x}
          cy={y}
          r={NODE_RADIUS + 6}
          className="fill-none stroke-primary-400 dark:stroke-primary-300 motion-safe:animate-pulse-glow"
          strokeWidth="2"
          strokeDasharray="4 3"
        >
          <animate
            attributeName="r"
            values={`${NODE_RADIUS + 4};${NODE_RADIUS + 8};${NODE_RADIUS + 4}`}
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.8;0.3;0.8"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Glow ring for available nodes */}
      {state === 'available' && (
        <circle
          cx={x}
          cy={y}
          r={NODE_RADIUS + 4}
          className="fill-none stroke-primary-400/50 dark:stroke-primary-300/50"
          strokeWidth="2"
        >
          <animate
            attributeName="opacity"
            values="0.3;0.8;0.3"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Focus ring */}
      <circle
        cx={x}
        cy={y}
        r={NODE_RADIUS + 3}
        className={clsx(
          'fill-none stroke-transparent stroke-2 transition-all duration-150',
          'group-focus-visible:stroke-primary-500',
        )}
      />

      {/* Main circle */}
      <circle
        cx={x}
        cy={y}
        r={NODE_RADIUS}
        className={clsx(
          'stroke-2 transition-all duration-200',
          stateFills[state],
          stateStrokes[state],
          isInteractive && 'hover:fill-primary-500/30 dark:hover:fill-primary-400/30',
        )}
      />

      {/* Icon */}
      <svg
        x={x - 12}
        y={y - 12}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className={stateIconColors[state]}
        aria-hidden="true"
      >
        {icon.path}
      </svg>

      {/* Visited checkmark overlay */}
      {state === 'visited' && (
        <svg
          x={x + 8}
          y={y - 18}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" className="fill-success" />
          <path
            d="M8 12l3 3 5-5"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )}
    </g>
  );
};

export { nodeIcons };
export default MapNode;
