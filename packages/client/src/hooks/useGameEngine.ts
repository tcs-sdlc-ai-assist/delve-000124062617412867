import { useRef, useCallback, useState } from 'react';
import { Engine } from '@delve/engine';
import type { ContentData, ActionLogEntry, EngineState } from '@delve/engine';
import { useGameStore } from '../state/gameStore';

interface UseGameEngineReturn {
  engine: React.MutableRefObject<Engine | null>;
  initEngine: (content: ContentData, seed: string, contentVersion: string) => void;
  applyAction: (action: ActionLogEntry) => EngineState;
  getState: () => EngineState | null;
  isInitialized: boolean;
}

export function useGameEngine(): UseGameEngineReturn {
  const engineRef = useRef<Engine | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const startRun = useGameStore((s) => s.startRun);

  const initEngine = useCallback(
    (content: ContentData, seed: string, contentVersion: string) => {
      const instance = new Engine(content, seed, contentVersion);
      engineRef.current = instance;
      setIsInitialized(true);
      startRun('daily', seed, contentVersion, content);
    },
    [startRun],
  );

  const applyAction = useCallback((action: ActionLogEntry): EngineState => {
    if (!engineRef.current) {
      throw new Error('Engine not initialized');
    }
    return engineRef.current.applyAction(action);
  }, []);

  const getState = useCallback((): EngineState | null => {
    if (!engineRef.current) {
      return null;
    }
    return engineRef.current.getCurrentState();
  }, []);

  return {
    engine: engineRef,
    initEngine,
    applyAction,
    getState,
    isInitialized,
  };
}
