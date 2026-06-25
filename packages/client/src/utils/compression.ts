import type { ActionLogEntry } from '@delve/engine';

export function compressActionLog(log: ActionLogEntry[]): string {
  const json = JSON.stringify(log);
  return btoa(encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_match, p1) =>
    String.fromCharCode(parseInt(p1, 16)),
  ));
}

export function decompressActionLog(data: string): ActionLogEntry[] {
  const json = decodeURIComponent(
    Array.from(atob(data))
      .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join(''),
  );
  return JSON.parse(json) as ActionLogEntry[];
}
