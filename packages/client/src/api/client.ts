import { API_PATHS } from '@delve/engine';
import type { ErrorResponse } from '@delve/engine';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

const TOKEN_KEY = 'delve_token';

/** Paths that must NOT trigger the global 401 token-clear logic. */
const AUTH_ENDPOINTS: string[] = [
  API_PATHS.AUTH_LOGIN,
  API_PATHS.AUTH_REGISTER,
  API_PATHS.AUTH_ME,
];

function isAuthEndpoint(path: string): boolean {
  return AUTH_ENDPOINTS.some((ep) => path.startsWith(ep));
}

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly details?: string;

  constructor(statusCode: number, message: string, details?: string) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

function buildQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string | number | boolean] => entry[1] !== undefined,
  );
  if (entries.length === 0) return '';
  const qs = new URLSearchParams(
    entries.map(([k, v]) => [k, String(v)]),
  ).toString();
  return `?${qs}`;
}

async function apiClient<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${BASE_URL}${path}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorBody: ErrorResponse | null = null;
    try {
      errorBody = (await response.json()) as ErrorResponse;
    } catch {
      // response body was not valid JSON — fall through to generic error
    }

    // Handle 401 — clear token only for non-auth endpoints
    if (response.status === 401 && !isAuthEndpoint(path)) {
      localStorage.removeItem(TOKEN_KEY);
    }

    throw new ApiError(
      response.status,
      errorBody?.error ?? response.statusText,
      errorBody?.details,
    );
  }

  // 204 No Content — return undefined cast as T
  if (response.status === 204) {
    return undefined as unknown as T;
  }

  return (await response.json()) as T;
}

export function get<T>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
): Promise<T> {
  const qs = params ? buildQueryString(params) : '';
  return apiClient<T>(`${path}${qs}`, { method: 'GET' });
}

export function post<T>(path: string, body: unknown): Promise<T> {
  return apiClient<T>(path, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export function put<T>(path: string, body: unknown): Promise<T> {
  return apiClient<T>(path, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
}

export function del<T>(path: string): Promise<T> {
  return apiClient<T>(path, { method: 'DELETE' });
}

export { TOKEN_KEY };
