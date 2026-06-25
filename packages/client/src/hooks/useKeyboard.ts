import { useEffect } from 'react';
import type { HotkeyAction } from '../types/accessibility';
import { useSettingsStore } from '../state/settingsStore';
import { useGameStore } from '../state/gameStore';
import { useUiStore } from '../state/uiStore';

interface UseKeyboardOptions {
  enabled?: boolean;
}

export function useKeyboard(options: UseKeyboardOptions = {}): void {
  const { enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when typing in an input
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        return;
      }

      const hotkeys = useSettingsStore.getState().a11y.hotkeys;
      const combat = useGameStore.getState().combat;
      const playCard = useGameStore.getState().playCard;
      const endTurn = useGameStore.getState().endTurn;
      const openModal = useUiStore.getState().openModal;
      const setScreen = useUiStore.getState().setScreen;
      const currentScreen = useUiStore.getState().currentScreen;

      const key = e.key.toLowerCase();

      // Build a reverse map: key -> action
      const reverseMap = new Map<string, HotkeyAction>();
      for (const [action, boundKey] of Object.entries(hotkeys)) {
        reverseMap.set(boundKey.toLowerCase(), action as HotkeyAction);
      }

      const action = reverseMap.get(key);
      if (!action) return;

      e.preventDefault();

      switch (action) {
        case 'playCard1':
        case 'playCard2':
        case 'playCard3':
        case 'playCard4':
        case 'playCard5': {
          if (!combat) return;
          const cardIndex = parseInt(action.replace('playCard', ''), 10) - 1;
          if (cardIndex >= 0 && cardIndex < combat.hand.length) {
            const card = combat.hand[cardIndex];
            const player = useGameStore.getState().player;
            if (card.cost <= player.energy) {
              playCard(cardIndex);
            }
          }
          break;
        }
        case 'endTurn': {
          if (combat) {
            endTurn();
          }
          break;
        }
        case 'openDeck': {
          openModal('deck-viewer');
          break;
        }
        case 'openMap': {
          if (currentScreen !== 'map') {
            setScreen('map');
          }
          break;
        }
        case 'toggleSettings': {
          openModal('settings');
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled]);
}
