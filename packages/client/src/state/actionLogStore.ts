import { create } from 'zustand';
import type { ActionLogEntry } from '@delve/engine';

interface ActionLogState {
  log: ActionLogEntry[];
  turnCounter: number;
}

interface ActionLogActions {
  recordAction: (action: string, params: Record<string, unknown>) => void;
  clearLog: () => void;
  getLog: () => ActionLogEntry[];
}

type ActionLogStore = ActionLogState & ActionLogActions;

export const useActionLogStore = create<ActionLogStore>((set, get) => ({
  log: [],
  turnCounter: 0,

  recordAction: (action: string, params: Record<string, unknown>) => {
    set((state) => {
      const entry: ActionLogEntry = {
        t: state.turnCounter,
        action,
        params,
      };
      return {
        log: [...state.log, entry],
        turnCounter: state.turnCounter + 1,
      };
    });
  },

  clearLog: () => {
    set({ log: [], turnCounter: 0 });
  },

  getLog: () => {
    return get().log;
  },
}));
