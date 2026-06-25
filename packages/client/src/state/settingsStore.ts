import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemeMode } from '../types/ui';
import type { A11ySettings } from '../types/accessibility';
import { DEFAULT_HOTKEYS } from '../types/accessibility';

interface SettingsState {
  theme: ThemeMode;
  a11y: A11ySettings;
  soundEnabled: boolean;
}

interface SettingsActions {
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  updateA11y: (partial: Partial<A11ySettings>) => void;
  toggleSound: () => void;
}

type SettingsStore = SettingsState & SettingsActions;

function getInitialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem('delve-settings');
    if (stored) {
      const parsed = JSON.parse(stored) as { state?: { theme?: ThemeMode } };
      if (parsed.state?.theme === 'light' || parsed.state?.theme === 'dark') {
        return parsed.state.theme;
      }
    }
  } catch {
    // ignore parse errors
  }

  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  return 'dark';
}

function applyThemeClass(theme: ThemeMode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }
}

const initialTheme = getInitialTheme();
applyThemeClass(initialTheme);

const DEFAULT_A11Y: A11ySettings = {
  reducedMotion: false,
  textScale: 1,
  highContrast: false,
  hotkeys: { ...DEFAULT_HOTKEYS },
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      theme: initialTheme,
      a11y: { ...DEFAULT_A11Y },
      soundEnabled: true,

      setTheme: (mode: ThemeMode) => {
        applyThemeClass(mode);
        set({ theme: mode });
      },

      toggleTheme: () => {
        set((state) => {
          const next: ThemeMode = state.theme === 'dark' ? 'light' : 'dark';
          applyThemeClass(next);
          return { theme: next };
        });
      },

      updateA11y: (partial: Partial<A11ySettings>) => {
        set((state) => ({
          a11y: { ...state.a11y, ...partial },
        }));
      },

      toggleSound: () => {
        set((state) => ({ soundEnabled: !state.soundEnabled }));
      },
    }),
    {
      name: 'delve-settings',
      partialize: (state) => ({
        theme: state.theme,
        a11y: state.a11y,
        soundEnabled: state.soundEnabled,
      }),
    },
  ),
);
