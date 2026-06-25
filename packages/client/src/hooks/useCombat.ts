import { useCallback, useMemo } from 'react';
import type { CombatState } from '@delve/engine';
import { useGameStore } from '../state/gameStore';

interface UseCombatReturn {
  combatState: CombatState | null;
  isPlayerTurn: boolean;
  playCard: (cardIndex: number, targetIndex?: number) => void;
  endTurn: () => void;
  canPlayCard: (cardIndex: number) => boolean;
}

export function useCombat(): UseCombatReturn {
  const combat = useGameStore((s) => s.combat);
  const player = useGameStore((s) => s.player);
  const playCardAction = useGameStore((s) => s.playCard);
  const endTurnAction = useGameStore((s) => s.endTurn);

  const isPlayerTurn = useMemo(() => {
    return combat !== null;
  }, [combat]);

  const canPlayCard = useCallback(
    (cardIndex: number): boolean => {
      if (!combat) return false;
      if (cardIndex < 0 || cardIndex >= combat.hand.length) return false;
      const card = combat.hand[cardIndex];
      return card.cost <= player.energy;
    },
    [combat, player.energy],
  );

  const playCard = useCallback(
    (cardIndex: number, targetIndex?: number) => {
      if (!canPlayCard(cardIndex)) return;
      playCardAction(cardIndex, targetIndex);
    },
    [canPlayCard, playCardAction],
  );

  const endTurn = useCallback(() => {
    if (!combat) return;
    endTurnAction();
  }, [combat, endTurnAction]);

  return {
    combatState: combat,
    isPlayerTurn,
    playCard,
    endTurn,
    canPlayCard,
  };
}
