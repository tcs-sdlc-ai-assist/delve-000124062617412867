import { useRef, useState, useCallback, useEffect } from 'react';
import { Engine } from '@delve/engine';
import type { ActionLogEntry, ContentData, EngineState } from '@delve/engine';

interface UseReplayReturn {
  loadReplay: (
    actionLog: ActionLogEntry[],
    seed: string,
    contentVersion: string,
    content: ContentData,
  ) => void;
  play: () => void;
  pause: () => void;
  seek: (step: number) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  state: EngineState | null;
}

export function useReplay(): UseReplayReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [state, setState] = useState<EngineState | null>(null);

  const actionLogRef = useRef<ActionLogEntry[]>([]);
  const contentRef = useRef<ContentData | null>(null);
  const seedRef = useRef('');
  const contentVersionRef = useRef('');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const rebuildToStep = useCallback((step: number): EngineState | null => {
    if (!contentRef.current) return null;

    const engine = new Engine(contentRef.current, seedRef.current, contentVersionRef.current);
    const log = actionLogRef.current;
    const targetStep = Math.min(step, log.length);

    for (let i = 0; i < targetStep; i++) {
      try {
        engine.applyAction(log[i]);
      } catch {
        break;
      }
    }

    return engine.getCurrentState();
  }, []);

  const loadReplay = useCallback(
    (
      actionLog: ActionLogEntry[],
      seed: string,
      contentVersion: string,
      content: ContentData,
    ) => {
      // Stop any existing playback
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      actionLogRef.current = actionLog;
      contentRef.current = content;
      seedRef.current = seed;
      contentVersionRef.current = contentVersion;

      setTotalSteps(actionLog.length);
      setCurrentStep(0);
      setIsPlaying(false);

      const initialState = rebuildToStep(0);
      setState(initialState);
    },
    [rebuildToStep],
  );

  const seek = useCallback(
    (step: number) => {
      const clamped = Math.max(0, Math.min(step, actionLogRef.current.length));
      setCurrentStep(clamped);
      const newState = rebuildToStep(clamped);
      setState(newState);
    },
    [rebuildToStep],
  );

  const play = useCallback(() => {
    if (currentStep >= totalSteps) return;
    setIsPlaying(true);
  }, [currentStep, totalSteps]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Playback interval
  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const intervalMs = Math.max(100, 1000 / speed);

    intervalRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1;
        if (next > actionLogRef.current.length) {
          setIsPlaying(false);
          return prev;
        }
        const newState = rebuildToStep(next);
        setState(newState);
        return next;
      });
    }, intervalMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, speed, rebuildToStep]);

  return {
    loadReplay,
    play,
    pause,
    seek,
    speed,
    setSpeed,
    currentStep,
    totalSteps,
    isPlaying,
    state,
  };
}
