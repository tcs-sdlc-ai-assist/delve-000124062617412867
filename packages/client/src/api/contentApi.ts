import { API_PATHS } from '@delve/engine';
import type { ContentResponse } from '@delve/engine';
import { get } from './client';

export function getContent(version?: string): Promise<ContentResponse> {
  return get<ContentResponse>(API_PATHS.CONTENT, version ? { version } : undefined);
}
