import type { ActionLogEntry, ContentData, ReplayResult } from './types';
import { Engine } from './engine';

export function replay(
  actionLog: ActionLogEntry[],
  seed: string,
  contentVersion: string,
  content: ContentData,
): ReplayResult {
  const engine = new Engine(content, seed, contentVersion);

  for (let i = 0; i < actionLog.length; i++) {
    const entry = actionLog[i];
    try {
      engine.applyAction(entry);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : String(err);
      return {
        valid: false,
        score: 0,
        floor: 0,
        win: false,
        reason: `Action ${i} (${entry.action}) failed: ${message}`,
      };
    }
  }

  const finalState = engine.getCurrentState();

  return {
    valid: true,
    score: finalState.score,
    floor: finalState.floor,
    win: finalState.won,
  };
}
