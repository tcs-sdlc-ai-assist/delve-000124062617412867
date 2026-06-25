import Dexie from 'dexie';
import type { Table } from 'dexie';
import type { RunMode } from '@delve/engine';

export interface CurrentRunRecord {
  runId?: number;
  mode: RunMode;
  seed: string;
  stateJson: string;
  updatedAt: number;
}

export interface OfflineQueueRecord {
  queueId?: number;
  status: 'pending' | 'sending' | 'failed';
  payload: string;
  createdAt: number;
  retries: number;
}

export interface UserSettingsRecord {
  key: string;
  value: string;
}

class DelveDB extends Dexie {
  currentRun!: Table<CurrentRunRecord, number>;
  offlineQueue!: Table<OfflineQueueRecord, number>;
  userSettings!: Table<UserSettingsRecord, string>;

  constructor() {
    super('DelveDB');

    this.version(1).stores({
      currentRun: '++runId, mode, seed',
      offlineQueue: '++queueId, status',
      userSettings: 'key',
    });
  }
}

export const db = new DelveDB();
