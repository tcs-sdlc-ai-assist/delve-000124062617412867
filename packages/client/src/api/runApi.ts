import { API_PATHS, buildPath } from '@delve/engine';
import type { RunSubmissionRequest, RunSubmissionResponse, ShareableResultDTO } from '@delve/engine';
import { get, post } from './client';

export function submitRun(data: RunSubmissionRequest): Promise<RunSubmissionResponse> {
  return post<RunSubmissionResponse>(API_PATHS.RUN_SUBMIT, data);
}

export function getRunById(runId: string): Promise<unknown> {
  const path = buildPath(API_PATHS.RUN_BY_ID, { runId });
  return get<unknown>(path);
}

export function getShareableResult(runId: string): Promise<ShareableResultDTO> {
  const path = buildPath(API_PATHS.RUN_SHARE, { runId });
  return get<ShareableResultDTO>(path);
}
