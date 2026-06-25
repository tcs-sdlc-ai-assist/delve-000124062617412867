import { useCallback, useMemo, useEffect, useState } from 'react';
import type { A11ySettings } from '../types/accessibility';
import { useSettingsStore } from '../state/settingsStore';

interface UseAccessibilityReturn {
  settings: A11ySettings;
  updateSettings: (partial: Partial<A11ySettings>) => void;
  reducedMotion: boolean;
  announceToScreenReader: (message: string) => void;
}

export function useAccessibility(): UseAccessibilityReturn {
  const a11y = useSettingsStore((s) => s.a11y);
  const updateA11y = useSettingsStore((s) => s.updateA11y);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mql.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mql.addEventListener('change', handler);
    return () => {
      mql.removeEventListener('change', handler);
    };
  }, []);

  const reducedMotion = useMemo(() => {
    return a11y.reducedMotion || prefersReducedMotion;
  }, [a11y.reducedMotion, prefersReducedMotion]);

  const updateSettings = useCallback(
    (partial: Partial<A11ySettings>) => {
      updateA11y(partial);
    },
    [updateA11y],
  );

  const announceToScreenReader = useCallback((message: string) => {
    if (typeof document === 'undefined') return;

    let liveRegion = document.getElementById('sr-announcer');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'sr-announcer';
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.style.position = 'absolute';
      liveRegion.style.width = '1px';
      liveRegion.style.height = '1px';
      liveRegion.style.overflow = 'hidden';
      liveRegion.style.clip = 'rect(0 0 0 0)';
      liveRegion.style.whiteSpace = 'nowrap';
      document.body.appendChild(liveRegion);
    }

    // Clear and re-set to trigger announcement
    liveRegion.textContent = '';
    requestAnimationFrame(() => {
      if (liveRegion) {
        liveRegion.textContent = message;
      }
    });
  }, []);

  return {
    settings: a11y,
    updateSettings,
    reducedMotion,
    announceToScreenReader,
  };
}
