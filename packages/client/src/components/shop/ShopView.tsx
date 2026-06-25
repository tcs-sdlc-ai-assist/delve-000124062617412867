import React, { useState } from 'react';
import clsx from 'clsx';
import type { CardDef, RelicDef } from '../../types/game';
import { useGameStore } from '../../state/gameStore';
import { GoldDisplay } from './GoldDisplay';
import { ShopItem } from './ShopItem';
import { Button } from '../shared/Button';
import { Modal } from '../shared/Modal';

export interface ShopCardItem {
  card: CardDef;
  price: number;
}

export interface ShopRelicItem {
  relic: RelicDef;
  price: number;
}

export interface ShopViewProps {
  cards: ShopCardItem[];
  relics: ShopRelicItem[];
  cardRemovalCost: number;
  onLeave: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  cards,
  relics,
  cardRemovalCost,
  onLeave,
}) => {
  const gold = useGameStore((s) => s.player.gold);
  const deck = useGameStore((s) => s.deck);
  const buyItem = useGameStore((s) => s.buyItem);
  const removeCardFromDeck = useGameStore((s) => s.removeCardFromDeck);

  const [soldCards, setSoldCards] = useState<Set<string>>(new Set());
  const [soldRelics, setSoldRelics] = useState<Set<string>>(new Set());
  const [confirmItem, setConfirmItem] = useState<{
    type: 'card' | 'relic' | 'removal';
    id: string;
    name: string;
    price: number;
  } | null>(null);
  const [showRemovalPicker, setShowRemovalPicker] = useState(false);

  const handleBuyCard = (item: ShopCardItem) => {
    setConfirmItem({
      type: 'card',
      id: item.card.id,
      name: item.card.name,
      price: item.price,
    });
  };

  const handleBuyRelic = (item: ShopRelicItem) => {
    setConfirmItem({
      type: 'relic',
      id: item.relic.id,
      name: item.relic.name,
      price: item.price,
    });
  };

  const handleConfirmPurchase = () => {
    if (!confirmItem) return;

    if (confirmItem.type === 'card') {
      buyItem({ itemType: 'card', cardId: confirmItem.id }, confirmItem.price);
      setSoldCards((prev) => new Set(prev).add(confirmItem.id));
    } else if (confirmItem.type === 'relic') {
      buyItem({ itemType: 'relic', relicId: confirmItem.id }, confirmItem.price);
      setSoldRelics((prev) => new Set(prev).add(confirmItem.id));
    } else if (confirmItem.type === 'removal') {
      removeCardFromDeck(confirmItem.id);
    }

    setConfirmItem(null);
  };

  const handleRemoveCard = (card: CardDef) => {
    setConfirmItem({
      type: 'removal',
      id: card.id,
      name: card.name,
      price: cardRemovalCost,
    });
    setShowRemovalPicker(false);
  };

  const canAffordRemoval = gold >= cardRemovalCost;

  return (
    <div className="flex flex-col gap-8 py-6 px-4 max-w-4xl mx-auto animate-fade-in motion-reduce:animate-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            Shop
          </h2>
          <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark mt-1">
            Browse wares and spend your gold wisely.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <GoldDisplay amount={gold} />
          <Button variant="ghost" size="md" onClick={onLeave}>
            Leave Shop
          </Button>
        </div>
      </div>

      {/* Cards section */}
      {cards.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-foreground dark:text-foreground-dark mb-4 flex items-center gap-2">
            <svg className="h-5 w-5 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Cards
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {cards.map((item) => (
              <ShopItem
                key={item.card.id}
                name={item.card.name}
                description={item.card.description}
                price={item.price}
                canAfford={gold >= item.price}
                sold={soldCards.has(item.card.id)}
                onClick={() => handleBuyCard(item)}
                icon={
                  <svg className="h-8 w-8 text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Relics section */}
      {relics.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-foreground dark:text-foreground-dark mb-4 flex items-center gap-2">
            <svg className="h-5 w-5 text-secondary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            Relics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {relics.map((item) => (
              <ShopItem
                key={item.relic.id}
                name={item.relic.name}
                description={item.relic.description}
                price={item.price}
                canAfford={gold >= item.price}
                sold={soldRelics.has(item.relic.id)}
                onClick={() => handleBuyRelic(item)}
                icon={
                  <svg className="h-8 w-8 text-secondary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Services section — card removal */}
      <section>
        <h3 className="text-lg font-semibold text-foreground dark:text-foreground-dark mb-4 flex items-center gap-2">
          <svg className="h-5 w-5 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Services
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ShopItem
            name="Card Removal"
            description="Remove a card from your deck permanently."
            price={cardRemovalCost}
            canAfford={canAffordRemoval}
            onClick={() => setShowRemovalPicker(true)}
            icon={
              <svg className="h-8 w-8 text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            }
          />
        </div>
      </section>

      {/* Card removal picker modal */}
      <Modal
        isOpen={showRemovalPicker}
        onClose={() => setShowRemovalPicker(false)}
        title="Remove a Card"
        size="lg"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Select a card to remove from your deck.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[50vh] overflow-y-auto">
            {deck.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleRemoveCard(card)}
                className={clsx(
                  'p-3 rounded-xl border border-border dark:border-border-dark text-left',
                  'bg-surface dark:bg-surface-dark',
                  'hover:border-error hover:bg-error-light/30 dark:hover:bg-error-dark/20',
                  'transition-all duration-200 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  'motion-reduce:transition-none',
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-primary-500">{card.cost}</span>
                  <span className="text-sm font-medium text-foreground dark:text-foreground-dark truncate">
                    {card.name}
                  </span>
                </div>
                <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark line-clamp-1">
                  {card.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Buy confirmation modal */}
      <Modal
        isOpen={!!confirmItem}
        onClose={() => setConfirmItem(null)}
        title="Confirm Purchase"
        size="sm"
      >
        {confirmItem && (
          <div className="flex flex-col gap-5">
            <p className="text-sm text-foreground dark:text-foreground-dark">
              {confirmItem.type === 'removal'
                ? `Remove "${confirmItem.name}" from your deck for ${confirmItem.price} gold?`
                : `Buy "${confirmItem.name}" for ${confirmItem.price} gold?`}
            </p>
            <div className="flex items-center justify-end gap-3">
              <Button
                variant="ghost"
                size="md"
                onClick={() => setConfirmItem(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleConfirmPurchase}
                disabled={gold < confirmItem.price}
              >
                Confirm
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ShopView;
