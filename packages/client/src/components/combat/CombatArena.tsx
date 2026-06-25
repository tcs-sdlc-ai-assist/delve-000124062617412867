import React, { useState, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { useGameStore } from '../../state/gameStore';
import { EnemyPanel } from './EnemyPanel';
import { CardHand } from './CardHand';
import { PlayerHUD } from './PlayerHUD';
import { EnergyDisplay } from './EnergyDisplay';
import { EndTurnButton } from './EndTurnButton';
import { CombatLog } from './CombatLog';
import { TargetingOverlay } from './TargetingOverlay';
import type { CombatLogEntry } from './CombatLog';
import { generateId } from '../../utils/a11y';

export interface CombatArenaProps {
  className?: string;
}

export const CombatArena: React.FC<CombatArenaProps> = ({ className }) => {
  const player = useGameStore((s) => s.player);
  const combat = useGameStore((s) => s.combat);
  const playCard = useGameStore((s) => s.playCard);
  const endTurn = useGameStore((s) => s.endTurn);

  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
  const [targetingMode, setTargetingMode] = useState(false);
  const [logEntries, setLogEntries] = useState<CombatLogEntry[]>([]);

  const addLogEntry = useCallback(
    (message: string, type: CombatLogEntry['type'] = 'action') => {
      setLogEntries((prev) => [
        ...prev,
        {
          id: generateId('log'),
          message,
          timestamp: Date.now(),
          type,
        },
      ]);
    },
    [],
  );

  const handleSelectCard = useCallback(
    (cardIndex: number) => {
      if (!combat) return;
      const card = combat.hand[cardIndex];
      if (!card) return;

      if (card.cost > player.energy) return;

      if (card.type === 'attack' && combat.enemies.filter((e) => e.hp > 0).length > 1) {
        setSelectedCardIndex(cardIndex);
        setTargetingMode(true);
      } else {
        const targetIndex = card.type === 'attack'
          ? combat.enemies.findIndex((e) => e.hp > 0)
          : undefined;
        playCard(cardIndex, targetIndex !== undefined && targetIndex >= 0 ? targetIndex : undefined);
        addLogEntry(`Played ${card.name}`, card.type === 'attack' ? 'damage' : 'action');
        setSelectedCardIndex(null);
      }
    },
    [combat, player.energy, playCard, addLogEntry],
  );

  const handleSelectTarget = useCallback(
    (targetIndex: number) => {
      if (selectedCardIndex === null || !combat) return;
      const card = combat.hand[selectedCardIndex];
      if (!card) return;

      playCard(selectedCardIndex, targetIndex);
      addLogEntry(
        `Played ${card.name} on ${combat.enemies[targetIndex]?.def.name ?? 'enemy'}`,
        'damage',
      );
      setSelectedCardIndex(null);
      setTargetingMode(false);
    },
    [selectedCardIndex, combat, playCard, addLogEntry],
  );

  const handleCancelTargeting = useCallback(() => {
    setSelectedCardIndex(null);
    setTargetingMode(false);
  }, []);

  const handleEndTurn = useCallback(() => {
    endTurn();
    addLogEntry('Turn ended', 'system');
    setSelectedCardIndex(null);
    setTargetingMode(false);
  }, [endTurn, addLogEntry]);

  const isEnemyTurn = false;

  const drawPileCount = combat?.drawPile.length ?? 0;
  const discardPileCount = combat?.discardPile.length ?? 0;
  const exhaustPileCount = combat?.exhaustPile.length ?? 0;

  if (!combat) {
    return null;
  }

  return (
    <div
      className={clsx(
        'relative flex flex-col h-full min-h-screen',
        'bg-background dark:bg-background-dark',
        className,
      )}
      role="main"
      aria-label="Combat arena"
    >
      {/* Top: Enemy area */}
      <section
        className="flex-shrink-0 px-4 pt-4 pb-2 md:px-8"
        aria-label="Enemies"
      >
        <EnemyPanel
          enemies={combat.enemies}
          targetingMode={targetingMode}
          targetedIndex={null}
          onSelectTarget={targetingMode ? handleSelectTarget : undefined}
        />
      </section>

      {/* Middle: Combat log */}
      <section
        className="flex-1 min-h-0 px-4 py-2 md:px-8 flex items-center justify-center"
        aria-label="Combat log"
      >
        <CombatLog
          entries={logEntries}
          className="w-full max-w-lg h-full max-h-48"
        />
      </section>

      {/* Bottom: Player HUD + Cards */}
      <section
        className="flex-shrink-0 px-4 pb-4 md:px-8 space-y-3"
        aria-label="Player area"
      >
        {/* Player HUD row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PlayerHUD
            player={player}
            drawPileCount={drawPileCount}
            discardPileCount={discardPileCount}
            exhaustPileCount={exhaustPileCount}
            className="flex-1 min-w-0"
          />
          <div className="flex items-center gap-3">
            <EnergyDisplay
              current={player.energy}
              max={player.maxEnergy}
            />
            <EndTurnButton
              onEndTurn={handleEndTurn}
              disabled={isEnemyTurn}
            />
          </div>
        </div>

        {/* Card hand */}
        <CardHand
          cards={combat.hand}
          energy={player.energy}
          onPlayCard={handleSelectCard}
          onSelectCard={handleSelectCard}
          selectedIndex={selectedCardIndex}
          disabled={isEnemyTurn}
        />
      </section>

      {/* Targeting overlay */}
      {targetingMode && (
        <TargetingOverlay
          enemies={combat.enemies}
          onSelectTarget={handleSelectTarget}
          onCancel={handleCancelTargeting}
        />
      )}
    </div>
  );
};

export default CombatArena;
