import { create } from 'zustand';
import type { Screen } from '../types/game';
import type { ModalType, ToastMessage, ToastType } from '../types/ui';

interface UiState {
  currentScreen: Screen;
  activeModal: ModalType;
  toasts: ToastMessage[];
  isLoading: boolean;
  sidebarOpen: boolean;
}

interface UiActions {
  setScreen: (screen: Screen) => void;
  openModal: (type: ModalType) => void;
  closeModal: () => void;
  addToast: (type: ToastType, message: string, duration?: number) => void;
  removeToast: (id: string) => void;
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
}

type UiStore = UiState & UiActions;

let toastIdCounter = 0;

export const useUiStore = create<UiStore>((set) => ({
  currentScreen: 'mode-select',
  activeModal: null,
  toasts: [],
  isLoading: false,
  sidebarOpen: false,

  setScreen: (screen: Screen) => {
    set({ currentScreen: screen });
  },

  openModal: (type: ModalType) => {
    set({ activeModal: type });
  },

  closeModal: () => {
    set({ activeModal: null });
  },

  addToast: (type: ToastType, message: string, duration?: number) => {
    const id = `toast_${Date.now()}_${toastIdCounter++}`;
    const toast: ToastMessage = { id, type, message, duration };
    set((state) => ({
      toasts: [...state.toasts, toast],
    }));

    const autoRemoveMs = duration ?? 5000;
    if (autoRemoveMs > 0) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, autoRemoveMs);
    }
  },

  removeToast: (id: string) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },
}));
