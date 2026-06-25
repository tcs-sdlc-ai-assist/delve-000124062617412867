import { useCallback, useMemo } from 'react';
import type { CardDef } from '@delve/engine';
import { useGameStore } from '../state/gameStore';
import { useUiStore } from '../state/uiStore';

interface UseDeckReturn {
  deck: CardDef[];
  deckSize: number;
  addCard: (card: CardDef) => void;
  removeCard: (cardId: string) => void;
  upgradeCard: (cardId: string) => void;
  viewDeck: () => void;
}

export function useDeck(): UseDeckReturn {
  const deck = useGameStore((s) => s.deck);
  const addCardAction = useGameStore((s) => s.addCardToDeck);
  const removeCardAction = useGameStore((s) => s.removeCardFromDeck);
  const upgradeCardAction = useGameStore((s) => s.upgradeCard);
  const openModal = useUiStore((s) => s.openModal);

  const deckSize = useMemo(() => deck.length, [deck]);

  const addCard = useCallback(
    (card: CardDef) => {
      addCardAction(card);
    },
    [addCardAction],
  );

  const removeCard = useCallback(
    (cardId: string) => {
      removeCardAction(cardId);
    },
    [removeCardAction],
  );

  const upgradeCard = useCallback(
    (cardId: string) => {
      upgradeCardAction(cardId);
    },
    [upgradeCardAction],
  );

  const viewDeck = useCallback(() => {
    openModal('deck-viewer');
  }, [openModal]);

  return {
    deck,
    deckSize,
    addCard,
    removeCard,
    upgradeCard,
    viewDeck,
  };
}
