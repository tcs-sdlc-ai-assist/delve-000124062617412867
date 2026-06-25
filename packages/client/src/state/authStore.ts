import { create } from 'zustand';
import * as authApi from '../api/authApi';
import { TOKEN_KEY } from '../api/client';

interface AuthUser {
  userId: string;
  username: string;
  displayName: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isGuest: boolean;
  isLoading: boolean;
}

interface AuthActions {
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, displayName: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: AuthUser, token: string) => void;
  checkAuth: () => Promise<void>;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isGuest: true,
  isLoading: false,

  login: async (username: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await authApi.login({ username, password });
      set({
        user: response.user,
        token: response.token,
        isGuest: false,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (username: string, displayName: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await authApi.register({ username, displayName, password });
      set({
        user: response.user,
        token: response.token,
        isGuest: false,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({
      user: null,
      token: null,
      isGuest: true,
      isLoading: false,
    });
  },

  setUser: (user: AuthUser, token: string) => {
    localStorage.setItem(TOKEN_KEY, token);
    set({
      user,
      token,
      isGuest: false,
    });
  },

  checkAuth: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ user: null, token: null, isGuest: true, isLoading: false });
      return;
    }

    set({ isLoading: true });
    try {
      const user = await authApi.getMe();
      set({
        user,
        token,
        isGuest: false,
        isLoading: false,
      });
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      set({
        user: null,
        token: null,
        isGuest: true,
        isLoading: false,
      });
    }
  },
}));
