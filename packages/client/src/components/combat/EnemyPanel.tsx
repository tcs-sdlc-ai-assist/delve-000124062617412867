import React from 'react';
import clsx from 'clsx';
import type { EnemyInstance } from '../../types/game';
import { EnemyCard } from './EnemyCard';

export interface EnemyPanelProps {
  enemies: EnemyInstance[];
  targetingMode?: boolean;
  targetedIndex?: number | null;
  onSelectTarget?: (index: number) => void;
  className?: string;
}

export const EnemyPanel: React.FC<EnemyPanelProps> = ({
  enemies,
  targetingMode = false,
  targetedIndex = null,
  onSelectTarget,
  className,
}) => {
  const aliveEnemies = enemies.filter((e) => e.hp > 0);

  return (
    <div
      className={clsx(
        'flex flex-wrap items-end justify-center gap-6 pt-10',
        className,
      )}
      role="group"
      aria-label={`Enemies. ${aliveEnemies.length} remaining.`}
    >
      {enemies.map((enemy, index) => {
        if (enemy.hp <= 0) return null;
        return (
          <EnemyCard
            key={enemy.id}
            enemy={enemy}
            index={index}
            targeted={targetedIndex === index}
            onClick={targetingMode ? onSelectTarget : undefined}
          />
        );
      })}
    </div>
  );
};

export default EnemyPanel;
