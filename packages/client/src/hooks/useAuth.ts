import { useCallback } from 'react';
import { useAuthStore } from '../state/authStore';

interface UseAuthReturn {
  user: { userId: string; username: string; displayName: string } | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, displayName: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const user = useAuthStore((s) => s.user);
  const isGuest = useAuthStore((s) => s.isGuest);
  const isLoading = useAuthStore((s) => s.isLoading);
  const loginAction = useAuthStore((s) => s.login);
  const registerAction = useAuthStore((s) => s.register);
  const logoutAction = useAuthStore((s) => s.logout);
  const checkAuthAction = useAuthStore((s) => s.checkAuth);

  const isAuthenticated = user !== null && !isGuest;

  const login = useCallback(
    async (username: string, password: string) => {
      await loginAction(username, password);
    },
    [loginAction],
  );

  const register = useCallback(
    async (username: string, displayName: string, password: string) => {
      await registerAction(username, displayName, password);
    },
    [registerAction],
  );

  const logout = useCallback(() => {
    logoutAction();
  }, [logoutAction]);

  const checkAuth = useCallback(async () => {
    await checkAuthAction();
  }, [checkAuthAction]);

  return {
    user,
    isAuthenticated,
    isGuest,
    isLoading,
    login,
    register,
    logout,
    checkAuth,
  };
}
