import React, { useState, useEffect, useRef, useCallback } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import type { EngineState, ActionLogEntry } from '@delve/engine';

interface ReplayData {
  actionLog: ActionLogEntry[];
  totalSteps: number;
}

interface UseReplayReturn {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  seekTo: (step: number) => void;
  stepForward: () => void;
  stepBackward: () => void;
}

function useReplay(data: ReplayData | null): UseReplayReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const totalSteps = data?.totalSteps ?? 0;

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (currentStep >= totalSteps - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  }, [currentStep, totalSteps]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const seekTo = useCallback(
    (step: number) => {
      setCurrentStep(Math.max(0, Math.min(step, totalSteps - 1)));
    },
    [totalSteps],
  );

  const stepForward = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1));
  }, [totalSteps]);

  const stepBackward = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    clearTimer();
    if (isPlaying && totalSteps > 0) {
      const interval = 1000 / speed;
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, interval);
    }
    return clearTimer;
  }, [isPlaying, speed, totalSteps, clearTimer]);

  return {
    currentStep,
    totalSteps,
    isPlaying,
    speed,
    play,
    pause,
    togglePlay,
    setSpeed,
    seekTo,
    stepForward,
    stepBackward,
  };
}

interface ReplayScreenProps {
  actionLog: ActionLogEntry[];
  gameState?: EngineState | null;
  onClose: () => void;
}

const SPEED_OPTIONS = [1, 2, 4];

export const ReplayScreen: React.FC<ReplayScreenProps> = ({
  actionLog,
  gameState,
  onClose,
}) => {
  const replayData: ReplayData = {
    actionLog,
    totalSteps: actionLog.length,
  };

  const {
    currentStep,
    totalSteps,
    isPlaying,
    speed,
    togglePlay,
    setSpeed,
    seekTo,
    stepForward,
    stepBackward,
  } = useReplay(replayData);

  const currentAction = actionLog[currentStep] ?? null;
  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seekTo(parseInt(e.target.value, 10));
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          stepForward();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          stepBackward();
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    },
    [togglePlay, stepForward, stepBackward, onClose],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen flex flex-col bg-background dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border dark:border-border-dark bg-surface/80 dark:bg-surface-dark/80 backdrop-blur-sm">
        <h2 className="text-lg font-bold text-foreground dark:text-foreground-dark">
          Replay Viewer
        </h2>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <svg
            className="h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Close
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Current action display */}
        <Card className="w-full max-w-lg p-6 mb-8">
          <div className="text-center">
            <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark mb-2">
              Step {currentStep + 1} of {totalSteps}
            </p>
            {currentAction ? (
              <>
                <p className="text-xl font-bold text-foreground dark:text-foreground-dark mb-1">
                  {currentAction.action.replace(/_/g, ' ')}
                </p>
                <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark font-mono">
                  {JSON.stringify(currentAction.params)}
                </p>
              </>
            ) : (
              <p className="text-foreground-muted dark:text-foreground-muted-dark">
                No action data
              </p>
            )}
          </div>

          {/* Game state summary */}
          {gameState && (
            <div className="mt-4 pt-4 border-t border-border dark:border-border-dark grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark">Floor</p>
                <p className="text-lg font-bold text-foreground dark:text-foreground-dark tabular-nums">
                  {gameState.floor}
                </p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark">HP</p>
                <p className="text-lg font-bold text-foreground dark:text-foreground-dark tabular-nums">
                  {gameState.player.hp}/{gameState.player.maxHp}
                </p>
              </div>
              <div>
                <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark">Score</p>
                <p className="text-lg font-bold text-foreground dark:text-foreground-dark tabular-nums">
                  {gameState.score}
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Progress bar */}
        <div className="w-full max-w-lg mb-6">
          <div className="relative h-2 rounded-full bg-surface-raised dark:bg-surface-raised-dark overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-600 to-secondary-500 rounded-full transition-all duration-150 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(0, totalSteps - 1)}
            value={currentStep}
            onChange={handleSliderChange}
            className="w-full mt-1 accent-primary-500 cursor-pointer"
            aria-label="Seek replay position"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Step backward */}
          <Button variant="ghost" size="sm" onClick={stepBackward} disabled={currentStep <= 0}>
            <svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
            </svg>
          </Button>

          {/* Play/Pause */}
          <Button variant="primary" size="md" onClick={togglePlay}>
            {isPlaying ? (
              <svg
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>

          {/* Step forward */}
          <Button variant="ghost" size="sm" onClick={stepForward} disabled={currentStep >= totalSteps - 1}>
            <svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
            </svg>
          </Button>

          {/* Speed selector */}
          <div className="ml-4 flex items-center gap-1 p-1 rounded-xl bg-surface-raised dark:bg-surface-raised-dark">
            {SPEED_OPTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={clsx(
                  'px-3 py-1 text-xs font-medium rounded-lg transition-all duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  'motion-reduce:transition-none',
                  speed === s
                    ? 'bg-gradient-to-br from-primary-600 to-secondary-500 text-white shadow-sm'
                    : 'text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark',
                )}
                aria-label={`Set speed to ${s}x`}
                aria-pressed={speed === s}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReplayScreen;
