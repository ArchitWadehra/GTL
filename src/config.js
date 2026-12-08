// Global constants used across the game. Tweak with care.
export const GAME_WIDTH = 960;   // internal resolution (UI is drawn at this size)
export const GAME_HEIGHT = 540;
export const TILE = 16;          // world tile size in pixels
export const WORLD_ZOOM = 3;     // world pixels are drawn 3x bigger (pixel-art scale)
export const PLAYER_SPEED = 82;  // world pixels per second
export const INTERACT_RANGE = 22;
export const SAVE_KEY = 'gtl-save-v1';
export const SETTINGS_KEY = 'gtl-settings-v1';
export const FONT = '"Press Start 2P", monospace';
export const HAND_FONT = 'Caveat, "Comic Sans MS", cursive'; // handwriting (letters, captions)

export const COLORS = {
  pink: 0xff7eb6,
  hotPink: 0xff3d8b,
  cyan: 0x5ce1e6,
  purple: 0x2a1840,
  deepPurple: 0x170d26,
  orange: 0xffa45c,
  yellow: 0xffe07a,
  white: 0xfff4ea,
  green: 0x7cf2a5,
  outline: 0x1a1020,
};

export const CSS = {
  pink: '#ff7eb6',
  hotPink: '#ff3d8b',
  cyan: '#5ce1e6',
  orange: '#ffa45c',
  yellow: '#ffe07a',
  white: '#fff4ea',
  dim: '#9c86b8',
  green: '#7cf2a5',
  dark: '#1a1020',
};

// Developer menu (F2): on while running `npm run dev`, or add #dev to the URL.
export const DEV_MENU = import.meta.env.DEV || (typeof location !== 'undefined' && location.hash === '#dev');
