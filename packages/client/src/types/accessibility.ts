export type HotkeyAction =
  | 'playCard1'
  | 'playCard2'
  | 'playCard3'
  | 'playCard4'
  | 'playCard5'
  | 'endTurn'
  | 'openDeck'
  | 'openMap'
  | 'toggleSettings';

export type HotkeyMap = Record<HotkeyAction, string>;

export interface A11ySettings {
  reducedMotion: boolean;
  textScale: number;
  highContrast: boolean;
  hotkeys: HotkeyMap;
}

export const DEFAULT_HOTKEYS: HotkeyMap = {
  playCard1: '1',
  playCard2: '2',
  playCard3: '3',
  playCard4: '4',
  playCard5: '5',
  endTurn: 'e',
  openDeck: 'd',
  openMap: 'm',
  toggleSettings: 'Escape',
};
