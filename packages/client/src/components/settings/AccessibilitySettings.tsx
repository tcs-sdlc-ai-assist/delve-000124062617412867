import React, { useCallback } from 'react';
import clsx from 'clsx';
import { Card } from '../shared/Card';
import { useSettingsStore } from '../../state/settingsStore';
import type { HotkeyAction } from '../../types/accessibility';
import { DEFAULT_HOTKEYS } from '../../types/accessibility';

interface AccessibilitySettingsProps {
  className?: string;
}

const HOTKEY_LABELS: Record<HotkeyAction, string> = {
  playCard1: 'Play Card 1',
  playCard2: 'Play Card 2',
  playCard3: 'Play Card 3',
  playCard4: 'Play Card 4',
  playCard5: 'Play Card 5',
  endTurn: 'End Turn',
  openDeck: 'Open Deck',
  openMap: 'Open Map',
  toggleSettings: 'Toggle Settings',
};

interface ToggleProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const Toggle: React.FC<ToggleProps> = ({ id, label, description, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 mr-4">
        <label
          htmlFor={id}
          className="text-sm font-medium text-foreground dark:text-foreground-dark cursor-pointer"
        >
          {label}
        </label>
        {description && (
          <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark mt-0.5">
            {description}
          </p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border-2 border-transparent',
          'transition-colors duration-200 ease-in-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
          'motion-reduce:transition-none',
          checked
            ? 'bg-gradient-to-r from-primary-600 to-secondary-500'
            : 'bg-gray-300 dark:bg-gray-600',
        )}
      >
        <span
          className={clsx(
            'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-lg',
            'transform transition-transform duration-200 ease-in-out',
            'motion-reduce:transition-none',
            checked ? 'translate-x-5' : 'translate-x-0',
          )}
        />
      </button>
    </div>
  );
};

export const AccessibilitySettings: React.FC<AccessibilitySettingsProps> = ({
  className,
}) => {
  const theme = useSettingsStore((s) => s.theme);
  const a11y = useSettingsStore((s) => s.a11y);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const toggleTheme = useSettingsStore((s) => s.toggleTheme);
  const updateA11y = useSettingsStore((s) => s.updateA11y);
  const toggleSound = useSettingsStore((s) => s.toggleSound);

  const handleTextScaleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = parseFloat(e.target.value);
      updateA11y({ textScale: value });
      if (typeof document !== 'undefined') {
        document.documentElement.style.fontSize = `${value * 100}%`;
      }
    },
    [updateA11y],
  );

  const handleHotkeyChange = useCallback(
    (action: HotkeyAction, key: string) => {
      updateA11y({
        hotkeys: {
          ...a11y.hotkeys,
          [action]: key,
        },
      });
    },
    [a11y.hotkeys, updateA11y],
  );

  const handleResetHotkeys = useCallback(() => {
    updateA11y({ hotkeys: { ...DEFAULT_HOTKEYS } });
  }, [updateA11y]);

  return (
    <div className={clsx('w-full max-w-lg mx-auto space-y-6', className)}>
      <h2 className="text-2xl font-bold text-foreground dark:text-foreground-dark">
        Settings
      </h2>

      {/* Display Settings */}
      <Card className="p-5">
        <h3 className="text-base font-semibold text-foreground dark:text-foreground-dark mb-4">
          Display
        </h3>

        {/* Theme toggle */}
        <Toggle
          id="settings-theme"
          label="Dark Mode"
          description="Toggle between light and dark themes"
          checked={theme === 'dark'}
          onChange={() => toggleTheme()}
        />

        {/* Text scale */}
        <div className="py-3">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="settings-text-scale"
              className="text-sm font-medium text-foreground dark:text-foreground-dark"
            >
              Text Scale
            </label>
            <span className="text-sm tabular-nums text-foreground-muted dark:text-foreground-muted-dark">
              {(a11y.textScale * 100).toFixed(0)}%
            </span>
          </div>
          <input
            id="settings-text-scale"
            type="range"
            min={0.8}
            max={1.5}
            step={0.05}
            value={a11y.textScale}
            onChange={handleTextScaleChange}
            className="w-full accent-primary-500 cursor-pointer"
            aria-label={`Text scale: ${(a11y.textScale * 100).toFixed(0)}%`}
          />
          <div className="flex justify-between text-xs text-foreground-muted dark:text-foreground-muted-dark mt-1">
            <span>80%</span>
            <span>100%</span>
            <span>150%</span>
          </div>
        </div>
      </Card>

      {/* Accessibility */}
      <Card className="p-5">
        <h3 className="text-base font-semibold text-foreground dark:text-foreground-dark mb-4">
          Accessibility
        </h3>

        <Toggle
          id="settings-reduced-motion"
          label="Reduced Motion"
          description="Minimize animations and transitions"
          checked={a11y.reducedMotion}
          onChange={(checked) => updateA11y({ reducedMotion: checked })}
        />

        <div className="border-t border-border dark:border-border-dark" />

        <Toggle
          id="settings-high-contrast"
          label="High Contrast"
          description="Increase contrast for better readability"
          checked={a11y.highContrast}
          onChange={(checked) => updateA11y({ highContrast: checked })}
        />
      </Card>

      {/* Audio */}
      <Card className="p-5">
        <h3 className="text-base font-semibold text-foreground dark:text-foreground-dark mb-4">
          Audio
        </h3>

        <Toggle
          id="settings-sound"
          label="Sound Effects"
          description="Enable or disable game sound effects"
          checked={soundEnabled}
          onChange={() => toggleSound()}
        />
      </Card>

      {/* Hotkeys */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-foreground dark:text-foreground-dark">
            Hotkeys
          </h3>
          <button
            type="button"
            onClick={handleResetHotkeys}
            className={clsx(
              'text-xs font-medium text-primary-500 hover:text-primary-400',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded',
              'transition-colors duration-150',
            )}
          >
            Reset to defaults
          </button>
        </div>

        <div className="space-y-2">
          {(Object.keys(HOTKEY_LABELS) as HotkeyAction[]).map((action) => (
            <div
              key={action}
              className="flex items-center justify-between py-2"
            >
              <label
                htmlFor={`hotkey-${action}`}
                className="text-sm text-foreground dark:text-foreground-dark"
              >
                {HOTKEY_LABELS[action]}
              </label>
              <input
                id={`hotkey-${action}`}
                type="text"
                value={a11y.hotkeys[action]}
                readOnly
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  e.preventDefault();
                  handleHotkeyChange(action, e.key);
                }}
                className={clsx(
                  'w-20 px-3 py-1.5 text-center text-sm font-mono rounded-lg',
                  'bg-surface-raised dark:bg-surface-raised-dark',
                  'border border-border dark:border-border-dark',
                  'text-foreground dark:text-foreground-dark',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                  'transition-all duration-200 ease-out motion-reduce:transition-none',
                  'cursor-pointer',
                )}
                aria-label={`Hotkey for ${HOTKEY_LABELS[action]}: press a key to change`}
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AccessibilitySettings;
