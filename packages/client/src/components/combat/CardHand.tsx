import React, { useState, useCallback } from 'react';
import clsx from 'clsx';
import type { CardDef } from '../../types/game';
import { CardComponent } from './CardComponent';

export interface CardHandProps {
  cards: CardDef[];
  energy: number;
  onPlayCard: (cardIndex: number) => void;
  onSelectCard?: (cardIndex: number) => void;
  selectedIndex?: number | null;
  disabled?: boolean;
  className?: string;
}

function getCardTransform(
  index: number,
  total: number,
): { rotation: number; translateY: number; translateX: number } {
  if (total <= 1) {
    return { rotation: 0, translateY: 0, translateX: 0 };
  }
  const center = (total - 1) / 2;
  const offset = index - center;
  const maxRotation = Math.min(total * 3, 20);
  const rotation = (offset / center) * maxRotation;
  const translateY = Math.abs(offset) * Math.abs(offset) * 4;
  const spreadFactor = Math.min(140, 800 / total);
  const translateX = offset * spreadFactor;
  return { rotation, translateY, translateX };
}

export const CardHand: React.FC<CardHandProps> = ({
  cards,
  energy,
  onPlayCard,
  onSelectCard,
  selectedIndex = null,
  disabled = false,
  className,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleSelect = useCallback(
    (index: number) => {
      if (disabled) return;
      if (onSelectCard) {
        onSelectCard(index);
      } else {
        onPlayCard(index);
      }
    },
    [disabled, onSelectCard, onPlayCard],
  );

  return (
    <div
      className={clsx(
        'relative flex items-end justify-center',
        'min-h-[200px] pb-4',
        className,
      )}
      role="group"
      aria-label={`Card hand. ${cards.length} cards.`}
    >
      {cards.map((card, index) => {
        const { rotation, translateY, translateX } = getCardTransform(
          index,
          cards.length,
        );
        const isHovered = hoveredIndex === index;
        const isPlayable = card.cost <= energy;

        return (
          <div
            key={`${card.id}-${index}`}
            className="absolute transition-all duration-200 ease-out motion-reduce:transition-none"
            style={{
              transform: `translateX(${translateX}px) translateY(${
                isHovered ? translateY - 24 : translateY
              }px) rotate(${isHovered ? 0 : rotation}deg)`,
              zIndex: isHovered ? 50 : index,
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <CardComponent
              card={card}
              index={index}
              selected={selectedIndex === index}
              disabled={disabled}
              playable={isPlayable}
              onSelect={handleSelect}
            />
          </div>
        );
      })}
    </div>
  );
};

export default CardHand;
