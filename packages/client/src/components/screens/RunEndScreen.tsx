import React from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import { ScoreSummary } from './ScoreSummary';
import { ShareButton } from './ShareButton';
import type { ScoreBreakdown, RunMode } from '@delve/engine';

interface RunEndScreenProps {
  won: boolean;
  score: number;
  floor: number;
  mode: RunMode;
  seed: string;
  scoreBreakdown: ScoreBreakdown;
  date?: string;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export const RunEndScreen: React.FC<RunEndScreenProps> = ({
  won,
  score,
  floor,
  mode,
  scoreBreakdown,
  date,
  onPlayAgain,
  onMainMenu,
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-background dark:bg-background-dark">
      {/* Result header */}
      <div className="text-center mb-8 motion-safe:animate-fade-in">
        {/* Result icon */}
        <div
          className={clsx(
            'inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 shadow-lg',
            won
              ? 'bg-gradient-to-br from-amber-400 to-yellow-500'
              : 'bg-gradient-to-br from-red-500 to-rose-600',
          )}
        >
          {won ? (
            <svg
              className="h-10 w-10 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          ) : (
            <svg
              className="h-10 w-10 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
              />
            </svg>
          )}
        </div>

        <h1
          className={clsx(
            'text-4xl md:text-5xl font-extrabold tracking-tight mb-2',
            won
              ? 'bg-gradient-to-br from-amber-400 to-yellow-500 bg-clip-text text-transparent'
              : 'bg-gradient-to-br from-red-500 to-rose-600 bg-clip-text text-transparent',
          )}
        >
          {won ? 'Victory!' : 'Defeated'}
        </h1>

        <p className="text-foreground-muted dark:text-foreground-muted-dark">
          {won
            ? `You conquered the dungeon on floor ${floor}!`
            : `You fell on floor ${floor}.`}
        </p>
      </div>

      {/* Score summary */}
      <div className="w-full max-w-md mb-8 motion-safe:animate-fade-in">
        <ScoreSummary breakdown={scoreBreakdown} animate />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3 motion-safe:animate-fade-in">
        <ShareButton
          mode={mode}
          score={score}
          floor={floor}
          won={won}
          date={date}
        />
        <Button variant="primary" size="lg" onClick={onPlayAgain}>
          Play Again
        </Button>
        <Button variant="ghost" size="lg" onClick={onMainMenu}>
          Main Menu
        </Button>
      </div>
    </div>
  );
};

export default RunEndScreen;
