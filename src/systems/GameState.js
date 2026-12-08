import { SAVE_KEY, SETTINGS_KEY } from '../config.js';
import { ITEMS } from '../data/items.js';
import EventBus from './EventBus.js';

const VERSION = 2;

// Everything that needs to survive a page refresh lives in `state`.
function freshState() {
  return {
    version: VERSION,
    // id = the current mission, or the NEXT one to start when active is false
    mission: { id: 'm001', step: 0, active: false, completed: [], progress: {} },
    inventory: ['phone'],
    memories: [], // unlocked memory ids (the scrapbook)
    flags: {},
    xp: 0,
    happiness: 20, // Ishi's mood (starts low: she's upset!), 0-100 (the heart bar under the XP)
    stickers: [], // souvenirs found on trips (the scrapbook)
    carrying: null, // { id, item } while carrying something
    location: { scene: 'City', spawn: 'start', x: null, y: null, facing: 'down' },
    playTime: 0,
  };
}

// Bring older save files up to date.
function migrate(data) {
  const base = freshState();
  const s = { ...base, ...data, mission: { ...base.mission, ...(data.mission || {}) } };
  if (!Array.isArray(s.memories)) s.memories = [];
  if (!Array.isArray(s.stickers)) s.stickers = [];
  if (typeof s.happiness !== 'number') s.happiness = 50;
  if (!s.mission.progress) s.mission.progress = {};
  if ((data.version || 1) < 2) {
    // v1 kept "next mission" in mission.next and m001 stayed as id after completing
    if (s.mission.completed.includes('m001') && s.mission.id === 'm001') {
      s.mission.id = 'm002';
      s.mission.step = 0;
      s.mission.active = false;
    }
    delete s.mission.next;
    if (s.mission.completed.includes('m001') && !s.memories.includes('mem_m001')) s.memories.push('mem_m001');
  }
  s.version = VERSION;
  return s;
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
      /* storage unavailable (private mode / sandbox): play on without saving */
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      this.state = migrate(JSON.parse(raw));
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
    EventBus.emit('flag:set', name, value);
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

  // ---- memories (scrapbook) ----
  hasMemory(id) {
    return this.state.memories.includes(id);
  }
  // returns true if this is a newly unlocked memory
  unlockMemory(id) {
    if (this.state.memories.includes(id)) return false;
    this.state.memories.push(id);
    EventBus.emit('memory:unlock', id);
    return true;
  }

  // ---- Ishi's happiness ----
  addHappiness(delta) {
    const before = this.state.happiness;
    this.state.happiness = Math.max(0, Math.min(100, before + delta));
    EventBus.emit('happiness:change', this.state.happiness, delta);
  }

  // ---- stickers (souvenirs) ----
  hasSticker(id) {
    return this.state.stickers.includes(id);
  }
  addSticker(id) {
    if (this.state.stickers.includes(id)) return false;
    this.state.stickers.push(id);
    EventBus.emit('sticker:unlock', id);
    return true;
  }

  setLocation(scene, x, y, facing) {
    this.state.location = { scene, spawn: null, x: Math.round(x), y: Math.round(y), facing };
  }
}

const GameState = new GameStateManager();
export default GameState;
export { freshState, migrate };
