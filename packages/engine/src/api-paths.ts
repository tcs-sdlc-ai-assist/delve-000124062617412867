export const API_PATHS = {
  RUN_SUBMIT: '/api/v1/run/submit',
  RUN_BY_ID: '/api/v1/run/:runId',
  RUN_SHARE: '/api/v1/run/:runId/share',
  LEADERBOARD_DAILY: '/api/v1/leaderboard/daily',
  LEADERBOARD_ALLTIME: '/api/v1/leaderboard/alltime',
  STATS: '/api/v1/stats',
  CONTENT: '/api/v1/content',
  DAILY_SEED: '/api/v1/daily-seed',
  AUTH_REGISTER: '/api/v1/auth/register',
  AUTH_LOGIN: '/api/v1/auth/login',
  AUTH_ME: '/api/v1/auth/me',
  HEALTH: '/api/v1/health',
} as const;

/**
 * Replace `:param` placeholders in a path template with actual values.
 *
 * @example
 * buildPath(API_PATHS.RUN_BY_ID, { runId: '123' })
 * // => '/api/v1/run/123'
 */
export function buildPath(
  path: string,
  params: Record<string, string>,
): string {
  let result = path;
  for (const [key, value] of Object.entries(params)) {
    result = result.replace(`:${key}`, encodeURIComponent(value));
  }
  return result;
}
