import { API_PATHS } from '@delve/engine';
import type { AuthRegisterRequest, AuthLoginRequest, AuthTokenResponse } from '@delve/engine';
import { post, get, TOKEN_KEY } from './client';

export async function register(data: AuthRegisterRequest): Promise<AuthTokenResponse> {
  const response = await post<AuthTokenResponse>(API_PATHS.AUTH_REGISTER, data);
  localStorage.setItem(TOKEN_KEY, response.token);
  return response;
}

export async function login(data: AuthLoginRequest): Promise<AuthTokenResponse> {
  const response = await post<AuthTokenResponse>(API_PATHS.AUTH_LOGIN, data);
  localStorage.setItem(TOKEN_KEY, response.token);
  return response;
}

export async function getMe(): Promise<AuthTokenResponse['user']> {
  const response = await get<AuthTokenResponse>(API_PATHS.AUTH_ME);
  return response.user;
}
