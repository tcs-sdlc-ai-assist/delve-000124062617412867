import React, { useState, useMemo } from 'react';
import clsx from 'clsx';
import type { CardDef, CardType } from '../../types/game';
import { Modal } from '../shared/Modal';
import { CardGrid } from './CardGrid';
import { Button } from '../shared/Button';

export interface DeckViewerProps {
  isOpen: boolean;
  onClose: () => void;
  cards: CardDef[];
  onCardClick?: (card: CardDef) => void;
}

type SortMode = 'type' | 'cost';

const typeOrder: Record<CardType, number> = {
  attack: 0,
  skill: 1,
  power: 2,
};

export const DeckViewer: React.FC<DeckViewerProps> = ({
  isOpen,
  onClose,
  cards,
  onCardClick,
}) => {
  const [sortMode, setSortMode] = useState<SortMode>('type');

  const sortedCards = useMemo(() => {
    const sorted = [...cards];
    if (sortMode === 'type') {
      sorted.sort((a, b) => {
        const typeDiff = typeOrder[a.type] - typeOrder[b.type];
        if (typeDiff !== 0) return typeDiff;
        return a.cost - b.cost;
      });
    } else {
      sorted.sort((a, b) => {
        const costDiff = a.cost - b.cost;
        if (costDiff !== 0) return costDiff;
        return typeOrder[a.type] - typeOrder[b.type];
      });
    }
    return sorted;
  }, [cards, sortMode]);

  const typeCounts = useMemo(() => {
    const counts: Record<CardType, number> = { attack: 0, skill: 0, power: 0 };
    for (const card of cards) {
      counts[card.type] += 1;
    }
    return counts;
  }, [cards]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Deck" size="lg">
      <div className="flex flex-col gap-4">
        {/* Header: card count + sort controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground dark:text-foreground-dark">
              {cards.length} {cards.length === 1 ? 'Card' : 'Cards'}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-foreground-muted dark:text-foreground-muted-dark">
              <span className="text-error-foreground dark:text-red-400">
                {typeCounts.attack} Atk
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-info-foreground dark:text-blue-400">
                {typeCounts.skill} Skl
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-success-foreground dark:text-green-400">
                {typeCounts.power} Pwr
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Sort cards">
            <Button
              variant={sortMode === 'type' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortMode('type')}
              aria-pressed={sortMode === 'type'}
            >
              By Type
            </Button>
            <Button
              variant={sortMode === 'cost' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortMode('cost')}
              aria-pressed={sortMode === 'cost'}
            >
              By Cost
            </Button>
          </div>
        </div>

        {/* Card grid */}
        <div className="max-h-[60vh] overflow-y-auto -mx-2 px-2">
          {sortedCards.length > 0 ? (
            <CardGrid cards={sortedCards} onCardClick={onCardClick} />
          ) : (
            <div className="py-12 text-center text-sm text-foreground-muted dark:text-foreground-muted-dark">
              Your deck is empty.
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default DeckViewer;
