import { SAVE_KEY, SETTINGS_KEY } from '../config.js';
import { ITEMS } from '../data/items.js';

// Everything that needs to survive a page refresh lives in `state`.
function freshState() {
  return {
    version: 1,
    mission: { id: 'm001', step: 0, active: false, completed: [] },
    inventory: ['phone'],
    flags: {},
    xp: 0,
    location: { scene: 'City', spawn: 'start', x: null, y: null, facing: 'down' },
    playTime: 0,
  };
}

class GameStateManager {
  constructor() {
    this.state = freshState();
    this.settings = { muted: false, musicVolume: 0.5, sfxVolume: 0.7 };
    this.loadSettings();
  }

  newGame() {
    this.state = freshState();
    this.save();
  }

  hasSave() {
    try {
      return !!localStorage.getItem(SAVE_KEY);
    } catch (e) {
      return false;
    }
  }

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Could not save game', e);
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      this.state = Object.assign(freshState(), data);
      return true;
    } catch (e) {
      console.warn('Save data was unreadable, starting fresh', e);
      this.state = freshState();
      return false;
    }
  }

  deleteSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (e) {
      /* ignore */
    }
  }

  // ---- settings (kept separate from the save file) ----
  loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) Object.assign(this.settings, JSON.parse(raw));
    } catch (e) {
      /* ignore */
    }
  }
  saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (e) {
      /* ignore */
    }
  }

  // ---- flags ----
  getFlag(name) {
    return this.state.flags[name];
  }
  setFlag(name, value = true) {
    this.state.flags[name] = value;
  }

  // ---- inventory ----
  hasItem(id) {
    return this.state.inventory.includes(id);
  }
  hasItemTag(tag) {
    return this.state.inventory.some((id) => ITEMS[id] && (ITEMS[id].tag === tag || id === tag));
  }
  addItem(id) {
    if (!this.state.inventory.includes(id)) this.state.inventory.push(id);
  }
  removeItem(id) {
    this.state.inventory = this.state.inventory.filter((i) => i !== id);
  }
  removeItemsWithTag(tag) {
    this.state.inventory = this.state.inventory.filter((id) => !(ITEMS[id] && ITEMS[id].tag === tag));
  }

  setLocation(scene, x, y, facing) {
    this.state.location = { scene, spawn: null, x: Math.round(x), y: Math.round(y), facing };
  }
}

const GameState = new GameStateManager();
export default GameState;
