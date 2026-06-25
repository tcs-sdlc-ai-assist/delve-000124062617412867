export type ModalType =
  | 'deck-viewer'
  | 'card-detail'
  | 'confirm'
  | 'settings'
  | null;

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

export type ThemeMode = 'light' | 'dark';
