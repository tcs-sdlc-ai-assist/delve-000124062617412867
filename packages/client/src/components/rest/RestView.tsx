import React, { useState } from 'react';
import clsx from 'clsx';
import type { CardDef } from '../../types/game';
import { useGameStore } from '../../state/gameStore';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { Modal } from '../shared/Modal';

export interface RestViewProps {
  onComplete: () => void;
}

export const RestView: React.FC<RestViewProps> = ({ onComplete }) => {
  const player = useGameStore((s) => s.player);
  const deck = useGameStore((s) => s.deck);
  const restHeal = useGameStore((s) => s.restHeal);
  const restUpgrade = useGameStore((s) => s.restUpgrade);

  const [showUpgradePicker, setShowUpgradePicker] = useState(false);
  const [chosen, setChosen] = useState(false);

  const healAmount = Math.floor(player.maxHp * 0.3);
  const healedHp = Math.min(player.hp + healAmount, player.maxHp);
  const upgradableCards = deck.filter((c) => !c.upgraded);

  const handleHeal = () => {
    restHeal();
    setChosen(true);
    setTimeout(onComplete, 1200);
  };

  const handleUpgradeSelect = (card: CardDef) => {
    restUpgrade(card.id);
    setShowUpgradePicker(false);
    setChosen(true);
    setTimeout(onComplete, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 py-12 px-4 animate-fade-in motion-reduce:animate-none">
      {/* Campfire visual */}
      <div className="relative flex items-center justify-center">
        <div
          className={clsx(
            'w-32 h-32 rounded-full',
            'bg-gradient-to-br from-warning/30 to-error/20',
            'dark:from-warning/20 dark:to-error/10',
            'animate-pulse-glow motion-reduce:animate-none',
          )}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="h-16 w-16 text-warning animate-float motion-reduce:animate-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground dark:text-foreground-dark mb-1">
          Rest Site
        </h2>
        <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
          Take a moment to recover before continuing your journey.
        </p>
      </div>

      {/* HP display */}
      <div className="flex items-center gap-2 text-sm text-foreground-muted dark:text-foreground-muted-dark">
        <svg className="h-4 w-4 text-error" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
        <span className="font-medium tabular-nums">
          {player.hp} / {player.maxHp} HP
        </span>
      </div>

      {/* Options */}
      {!chosen ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg">
          {/* Heal option */}
          <Card hoverable onClick={handleHeal} className="p-6 flex flex-col items-center gap-4 text-center">
            <div
              className={clsx(
                'w-14 h-14 rounded-2xl flex items-center justify-center',
                'bg-gradient-to-br from-success/20 to-success/10',
                'dark:from-success/30 dark:to-success/10',
              )}
            >
              <svg
                className="h-7 w-7 text-success"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground dark:text-foreground-dark mb-1">
                Heal
              </h3>
              <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
                Restore <span className="font-semibold text-success">{healAmount} HP</span>
              </p>
              <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark mt-1">
                ({player.hp} → {healedHp})
              </p>
            </div>
          </Card>

          {/* Upgrade option */}
          <Card
            hoverable={upgradableCards.length > 0}
            onClick={upgradableCards.length > 0 ? () => setShowUpgradePicker(true) : undefined}
            className={clsx(
              'p-6 flex flex-col items-center gap-4 text-center',
              upgradableCards.length === 0 && 'opacity-50',
            )}
          >
            <div
              className={clsx(
                'w-14 h-14 rounded-2xl flex items-center justify-center',
                'bg-gradient-to-br from-primary-500/20 to-secondary-500/10',
                'dark:from-primary-500/30 dark:to-secondary-500/10',
              )}
            >
              <svg
                className="h-7 w-7 text-primary-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground dark:text-foreground-dark mb-1">
                Upgrade
              </h3>
              <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
                Upgrade a card in your deck
              </p>
              {upgradableCards.length === 0 && (
                <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark mt-1">
                  No upgradable cards
                </p>
              )}
            </div>
          </Card>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 animate-fade-in-up motion-reduce:animate-none">
          <svg
            className="h-12 w-12 text-success"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <p className="text-lg font-semibold text-foreground dark:text-foreground-dark">
            Done!
          </p>
        </div>
      )}

      {/* Upgrade picker modal */}
      <Modal
        isOpen={showUpgradePicker}
        onClose={() => setShowUpgradePicker(false)}
        title="Upgrade a Card"
        size="lg"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Select a card to upgrade.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[50vh] overflow-y-auto">
            {upgradableCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleUpgradeSelect(card)}
                className={clsx(
                  'p-3 rounded-xl border border-border dark:border-border-dark text-left',
                  'bg-surface dark:bg-surface-dark',
                  'hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950/40',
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
    </div>
  );
};

export default RestView;
