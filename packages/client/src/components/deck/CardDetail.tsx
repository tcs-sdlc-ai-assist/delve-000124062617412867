import React from 'react';
import clsx from 'clsx';
import type { CardDef } from '../../types/game';
import { Modal } from '../shared/Modal';
import { StatusBadge } from '../shared/StatusBadge';
import { Button } from '../shared/Button';

export interface CardDetailProps {
  isOpen: boolean;
  onClose: () => void;
  card: CardDef | null;
  upgradePreview?: CardDef | null;
}

const typeBadgeVariant: Record<CardDef['type'], 'error' | 'info' | 'success'> = {
  attack: 'error',
  skill: 'info',
  power: 'success',
};

export const CardDetail: React.FC<CardDetailProps> = ({
  isOpen,
  onClose,
  card,
  upgradePreview,
}) => {
  if (!card) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={card.name} size="sm">
      <div className="flex flex-col gap-5">
        {/* Card icon area */}
        <div
          className={clsx(
            'flex items-center justify-center h-32 rounded-xl',
            'bg-gradient-to-br from-primary-600/10 to-secondary-500/10',
            'dark:from-primary-600/20 dark:to-secondary-500/20',
          )}
        >
          <div className="flex flex-col items-center gap-2">
            <span
              className={clsx(
                'flex items-center justify-center w-14 h-14 rounded-2xl text-2xl font-extrabold',
                'bg-gradient-to-br from-primary-600 to-secondary-500 text-white shadow-lg',
              )}
            >
              {card.cost}
            </span>
            {card.upgraded && (
              <span className="text-xs font-semibold text-success dark:text-green-400">
                Upgraded
              </span>
            )}
          </div>
        </div>

        {/* Type badge */}
        <div className="flex items-center gap-2">
          <StatusBadge variant={typeBadgeVariant[card.type]}>
            {card.type.charAt(0).toUpperCase() + card.type.slice(1)}
          </StatusBadge>
          <span className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Cost: {card.cost}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-foreground dark:text-foreground-dark leading-relaxed">
          {card.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4">
          {card.damage !== undefined && card.damage > 0 && (
            <div className="flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-error-foreground dark:text-red-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm font-semibold text-error-foreground dark:text-red-400">
                {card.damage} Damage
              </span>
            </div>
          )}
          {card.block !== undefined && card.block > 0 && (
            <div className="flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-info-foreground dark:text-blue-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm font-semibold text-info-foreground dark:text-blue-400">
                {card.block} Block
              </span>
            </div>
          )}
        </div>

        {/* Effects */}
        {card.effects && card.effects.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-foreground-muted dark:text-foreground-muted-dark uppercase tracking-wider">
              Effects
            </span>
            <div className="flex flex-wrap gap-2">
              {card.effects.map((effect) => (
                <StatusBadge key={effect.id} variant="neutral" className="text-xs">
                  {effect.name} x{effect.stacks}
                </StatusBadge>
              ))}
            </div>
          </div>
        )}

        {/* Upgrade preview */}
        {!card.upgraded && upgradePreview && (
          <div
            className={clsx(
              'p-4 rounded-xl border border-success/30',
              'bg-success-light/50 dark:bg-success-dark/10',
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <svg
                className="h-4 w-4 text-success"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              <span className="text-sm font-semibold text-success-foreground dark:text-green-400">
                Upgrade Preview
              </span>
            </div>
            <p className="text-xs text-foreground dark:text-foreground-dark">
              {upgradePreview.description}
            </p>
            <div className="flex items-center gap-3 mt-2 text-xs">
              {upgradePreview.damage !== undefined && upgradePreview.damage > 0 && (
                <span className="text-error-foreground dark:text-red-400 font-medium">
                  {upgradePreview.damage} Damage
                </span>
              )}
              {upgradePreview.block !== undefined && upgradePreview.block > 0 && (
                <span className="text-info-foreground dark:text-blue-400 font-medium">
                  {upgradePreview.block} Block
                </span>
              )}
            </div>
          </div>
        )}

        {/* Close button */}
        <div className="flex justify-end pt-2">
          <Button variant="secondary" size="md" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CardDetail;
