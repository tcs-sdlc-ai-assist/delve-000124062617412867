import React, { useState, useCallback } from 'react';
import clsx from 'clsx';
import type { NodeType } from '../../types/game';
import { nodeIcons } from './MapNode';

const NODE_TYPES: NodeType[] = [
  'combat',
  'elite',
  'event',
  'shop',
  'rest',
  'treasure',
  'boss',
];

/**
 * Legend panel showing all node type icons with labels.
 * Positioned in the bottom-right corner of the map.
 * Collapsible on mobile via a toggle button.
 */
export const MapLegend: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggle = useCallback(() => {
    setCollapsed((prev) => !prev);
  }, []);

  return (
    <div
      className={clsx(
        'absolute bottom-4 right-4 z-10',
        'bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-md',
        'border border-border dark:border-border-dark',
        'rounded-xl shadow-soft-md',
        'transition-all duration-200 ease-out',
        'motion-reduce:transition-none',
      )}
    >
      {/* Toggle button — visible on small screens, always functional */}
      <button
        type="button"
        onClick={toggle}
        className={clsx(
          'flex items-center gap-2 px-3 py-2 w-full text-left',
          'text-sm font-medium text-foreground dark:text-foreground-dark',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
          'rounded-xl',
          !collapsed && 'border-b border-border dark:border-border-dark rounded-b-none',
        )}
        aria-expanded={!collapsed}
        aria-controls="map-legend-content"
      >
        {/* Map icon */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-primary-500 dark:text-primary-400 shrink-0"
        >
          <path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z" />
          <path d="M9 4v13M15 7v13" />
        </svg>
        <span>Legend</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={clsx(
            'ml-auto transition-transform duration-200',
            'motion-reduce:transition-none',
            collapsed ? 'rotate-0' : 'rotate-180',
          )}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Legend content */}
      {!collapsed && (
        <div
          id="map-legend-content"
          className="px-3 py-2 space-y-1.5"
          role="list"
          aria-label="Map node types"
        >
          {NODE_TYPES.map((nodeType) => {
            const icon = nodeIcons[nodeType];
            return (
              <div
                key={nodeType}
                className="flex items-center gap-2.5"
                role="listitem"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="text-primary-500 dark:text-primary-400 shrink-0"
                  aria-hidden="true"
                >
                  {icon.path}
                </svg>
                <span className="text-xs text-foreground dark:text-foreground-dark capitalize">
                  {icon.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MapLegend;
