import { useCallback } from 'react';
import type { ActionLogEntry } from '@delve/engine';
import { useActionLogStore } from '../state/actionLogStore';

interface UseActionLogReturn {
  log: ActionLogEntry[];
  recordAction: (action: string, params: Record<string, unknown>) => void;
  clearLog: () => void;
  exportLog: () => ActionLogEntry[];
}

export function useActionLog(): UseActionLogReturn {
  const log = useActionLogStore((s) => s.log);
  const recordActionStore = useActionLogStore((s) => s.recordAction);
  const clearLogStore = useActionLogStore((s) => s.clearLog);
  const getLog = useActionLogStore((s) => s.getLog);

  const recordAction = useCallback(
    (action: string, params: Record<string, unknown>) => {
      recordActionStore(action, params);
    },
    [recordActionStore],
  );

  const clearLog = useCallback(() => {
    clearLogStore();
  }, [clearLogStore]);

  const exportLog = useCallback((): ActionLogEntry[] => {
    return getLog();
  }, [getLog]);

  return {
    log,
    recordAction,
    clearLog,
    exportLog,
  };
}
