import React from 'react';
import clsx from 'clsx';

export interface MapPathProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  visited: boolean;
}

/**
 * SVG bezier path connecting two map nodes.
 * Visited paths render as solid primary-colored lines;
 * unvisited paths render as dashed muted lines.
 */
export const MapPath: React.FC<MapPathProps> = ({ from, to, visited }) => {
  // Compute control points for a smooth vertical bezier curve.
  // The curve bows outward based on the vertical distance between nodes.
  const dy = to.y - from.y;
  const controlOffset = Math.abs(dy) * 0.4;

  const d = `M ${from.x} ${from.y} C ${from.x} ${from.y + controlOffset}, ${to.x} ${to.y - controlOffset}, ${to.x} ${to.y}`;

  return (
    <path
      d={d}
      className={clsx(
        'transition-all duration-300 ease-out',
        'motion-reduce:transition-none',
        visited
          ? 'stroke-primary-500 dark:stroke-primary-400'
          : 'stroke-foreground-muted/30 dark:stroke-foreground-muted-dark/30',
      )}
      fill="none"
      strokeWidth={visited ? 2.5 : 1.5}
      strokeDasharray={visited ? 'none' : '6 4'}
      strokeLinecap="round"
    />
  );
};

export default MapPath;
