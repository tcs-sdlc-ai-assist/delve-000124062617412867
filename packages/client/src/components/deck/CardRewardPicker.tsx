import React, { useState } from 'react';
import clsx from 'clsx';
import type { CardDef } from '../../types/game';
import { Card } from '../shared/Card';
import { Button } from '../shared/Button';
import { StatusBadge } from '../shared/StatusBadge';

export interface CardRewardPickerProps {
  cards: CardDef[];
  onSelect: (card: CardDef) => void;
  onSkip: () => void;
}

const typeBadgeVariant: Record<CardDef['type'], 'error' | 'info' | 'success'> = {
  attack: 'error',
  skill: 'info',
  power: 'success',
};

export const CardRewardPicker: React.FC<CardRewardPickerProps> = ({
  cards,
  onSelect,
  onSkip,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedCard = cards.find((c) => c.id === selectedId) ?? null;

  const handleConfirm = () => {
    if (selectedCard) {
      onSelect(selectedCard);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8 px-4 animate-fade-in-up motion-reduce:animate-none">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground dark:text-foreground-dark mb-1">
          Choose a Card
        </h2>
        <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
          Select a card to add to your deck, or skip.
        </p>
      </div>

      {/* Card choices */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-3xl">
        {cards.map((card) => {
          const isSelected = selectedId === card.id;

          return (
            <Card
              key={card.id}
              hoverable
              onClick={() => setSelectedId(card.id)}
              className={clsx(
                'p-5 flex flex-col gap-3 relative',
                isSelected &&
                  'ring-2 ring-primary-500 shadow-glow border-primary-400',
              )}
            >
              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-primary-600 to-secondary-500 flex items-center justify-center shadow-lg">
                  <svg
                    className="h-3.5 w-3.5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}

              {/* Cost badge */}
              <div className="flex items-center justify-between">
                <span
                  className={clsx(
                    'flex items-center justify-center w-9 h-9 rounded-xl text-base font-extrabold',
                    'bg-gradient-to-br from-primary-600 to-secondary-500 text-white shadow-md',
                  )}
                >
                  {card.cost}
                </span>
                <StatusBadge variant={typeBadgeVariant[card.type]} className="text-xs">
                  {card.type.charAt(0).toUpperCase() + card.type.slice(1)}
                </StatusBadge>
              </div>

              {/* Name */}
              <h3 className="text-base font-bold text-foreground dark:text-foreground-dark">
                {card.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark flex-1">
                {card.description}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-3 text-sm">
                {card.damage !== undefined && card.damage > 0 && (
                  <span className="flex items-center gap-1 text-error-foreground dark:text-red-400 font-medium">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {card.damage}
                  </span>
                )}
                {card.block !== undefined && card.block > 0 && (
                  <span className="flex items-center gap-1 text-info-foreground dark:text-blue-400 font-medium">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    {card.block}
                  </span>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Button
          variant="primary"
          size="lg"
          disabled={!selectedCard}
          onClick={handleConfirm}
        >
          Add to Deck
        </Button>
        <Button variant="ghost" size="lg" onClick={onSkip}>
          Skip
        </Button>
      </div>
    </div>
  );
};

export default CardRewardPicker;
