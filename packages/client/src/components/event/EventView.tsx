import React from 'react';
import clsx from 'clsx';
import { useGameStore } from '../../state/gameStore';
import { Card } from '../shared/Card';
import { EventChoice } from './EventChoice';

export interface EventOption {
  text: string;
  outcomeHint?: string;
  disabled?: boolean;
}

export interface EventViewProps {
  title: string;
  narrative: string;
  choices: EventOption[];
  icon?: React.ReactNode;
  onChoiceSelect: (index: number) => void;
}

export const EventView: React.FC<EventViewProps> = ({
  title,
  narrative,
  choices,
  icon,
  onChoiceSelect,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 py-12 px-4 animate-fade-in motion-reduce:animate-none">
      {/* Event card container */}
      <div className="w-full max-w-xl">
        <Card className="overflow-hidden">
          {/* Header with gradient accent */}
          <div
            className={clsx(
              'relative px-6 py-8',
              'bg-gradient-to-br from-primary-600/10 to-secondary-500/10',
              'dark:from-primary-600/20 dark:to-secondary-500/20',
            )}
          >
            {/* Icon */}
            <div className="flex justify-center mb-4">
              {icon || (
                <div
                  className={clsx(
                    'w-16 h-16 rounded-2xl flex items-center justify-center',
                    'bg-gradient-to-br from-primary-600 to-secondary-500 shadow-lg',
                  )}
                >
                  <svg
                    className="h-8 w-8 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
              )}
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-foreground dark:text-foreground-dark text-center">
              {title}
            </h2>
          </div>

          {/* Narrative text */}
          <div className="px-6 py-6">
            <p className="text-sm text-foreground dark:text-foreground-dark leading-relaxed whitespace-pre-line">
              {narrative}
            </p>
          </div>

          {/* Divider */}
          <div className="px-6">
            <div className="h-px bg-border dark:bg-border-dark" />
          </div>

          {/* Choices */}
          <div className="px-6 py-6 flex flex-col gap-3">
            {choices.map((choice, index) => (
              <EventChoice
                key={index}
                index={index}
                text={choice.text}
                outcomeHint={choice.outcomeHint}
                disabled={choice.disabled}
                onClick={() => onChoiceSelect(index)}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EventView;
