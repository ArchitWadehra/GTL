import EventBus from './EventBus.js';
import GameState from './GameState.js';
import { MISSIONS, MISSION_ORDER } from '../data/missions.js';
import { ITEMS } from '../data/items.js';

// Listens for gameplay events and moves the current mission forward.
// Gameplay code only needs to emit simple events (see the list in init()).
class MissionManagerClass {
  constructor() {
    this.ready = false;
  }

  init() {
    if (this.ready) return;
    this.ready = true;
    const map = {
      'scene:enter': 'scene',
      'npc:talk': 'talk',
      'item:collect': 'collect',
      'item:deliver': 'deliver',
      'zone:enter': 'zone',
      'minigame:complete': 'minigame',
      'story:event': 'event',
    };
    Object.entries(map).forEach(([ev, type]) => EventBus.on(ev, (id, meta) => this.handle(type, id, meta || {})));
  }

  // ---------------------------------------------------------------- queries
  get current() {
    const m = GameState.state.mission;
    if (!m || !m.active) return null;
    return MISSIONS[m.id] || null;
  }

  // The mission that will start next (when none is active)
  get upcoming() {
    const m = GameState.state.mission;
    if (m.active) return null;
    const mission = MISSIONS[m.id] || null;
    // a mission that isn't built yet ('planned') is skipped if a later one is ready
    if (mission && mission.status === 'planned') {
      const later = this.nextPlayable(MISSION_ORDER.indexOf(mission.id));
      if (later) return later;
    }
    return mission;
  }

  // The first mission after position `idx` that is built ('ready') and not done yet
  nextPlayable(idx) {
    const id = MISSION_ORDER.slice(idx + 1).find((k) => MISSIONS[k].status === 'ready' && !this.isCompleted(k));
    return id ? MISSIONS[id] : null;
  }

  get currentObjective() {
    const mission = this.current;
    if (!mission) return null;
    return mission.objectives[GameState.state.mission.step] || null;
  }

  isObjective(objectiveId) {
    const o = this.currentObjective;
    return !!o && o.id === objectiveId;
  }

  isActive(missionId) {
    const m = GameState.state.mission;
    return m.active && m.id === missionId;
  }

  isCompleted(id) {
    return GameState.state.mission.completed.includes(id);
  }

  // true while the mission is running or once it has been completed
  isReached(missionId) {
    return this.isActive(missionId) || this.isCompleted(missionId);
  }

  // Has the given objective of the current mission been passed already?
  isPast(objectiveId) {
    const mission = this.current;
    if (!mission) return false;
    const idx = mission.objectives.findIndex((o) => o.id === objectiveId);
    return idx >= 0 && GameState.state.mission.step > idx;
  }

  // progress for counted objectives: { done, total } or null
  progressOf(objective) {
    if (!objective || !objective.trigger.count) return null;
    const list = GameState.state.mission.progress[objective.id] || [];
    return { done: list.length, total: objective.trigger.count };
  }

  // ---------------------------------------------------------------- lifecycle
  start(missionId) {
    const m = GameState.state.mission;
    m.id = missionId;
    m.step = 0;
    m.progress = {};
    m.active = true;
    GameState.save();
    EventBus.emit('mission:started', MISSIONS[missionId]);
    EventBus.emit('mission:updated');
  }

  matches(t, type, id, meta) {
    const tag = meta.tag || (ITEMS[id] && ITEMS[id].tag);
    if (t.id && t.id === id) return true;
    if (t.ids && t.ids.includes(id)) return true;
    if (t.tag && tag === t.tag) return true;
    if (t.id && (type === 'collect' || type === 'deliver') && tag === t.id) return true; // id may name a tag
    return !t.id && !t.ids && !t.tag; // a trigger with only a type matches anything of that type
  }

  handle(type, id, meta = {}) {
    const obj = this.currentObjective;
    if (!obj) return;
    const t = obj.trigger;
    if (t.type !== type || !this.matches(t, type, id, meta)) return;
    if (t.count) {
      const prog = GameState.state.mission.progress;
      const list = prog[obj.id] || (prog[obj.id] = []);
      const key = t.repeatable ? `${id}#${list.length}` : id;
      if (list.includes(key)) return;
      list.push(key);
      EventBus.emit('mission:progress', obj, list.length, t.count);
      if (list.length < t.count) {
        GameState.save();
        EventBus.emit('mission:updated');
        return;
      }
    }
    this.advance();
  }

  advance() {
    const mission = this.current;
    if (!mission) return;
    const done = mission.objectives[GameState.state.mission.step];
    GameState.state.mission.step += 1;
    EventBus.emit('mission:objectiveComplete', done);
    if (GameState.state.mission.step >= mission.objectives.length) {
      this.complete();
    } else {
      GameState.save();
      EventBus.emit('mission:updated');
    }
  }

  complete() {
    const mission = this.current;
    const m = GameState.state.mission;
    m.active = false;
    if (!m.completed.includes(mission.id)) m.completed.push(mission.id);
    GameState.state.xp += mission.reward.xp || 0;
    if (mission.reward.item) GameState.addItem(mission.reward.item);
    // scrapbook memories earned by this mission (revealed after the celebration)
    this.newMemories = (mission.reward.memories || []).filter((id) => GameState.unlockMemory(id));
    // point at the next mission in the story
    // (missions still 'planned' are skipped; see data/missions.js)
    const idx = MISSION_ORDER.indexOf(mission.id);
    const playable = this.nextPlayable(idx);
    const nextId = playable ? playable.id : MISSION_ORDER[idx + 1] || null;
    m.id = nextId || mission.id;
    m.step = 0;
    m.progress = {};
    GameState.save();
    EventBus.emit('mission:updated');
    EventBus.emit('mission:complete', mission);
  }

  // Used by the developer menu: mark everything before `missionId` as done.
  jumpTo(missionId) {
    const idx = MISSION_ORDER.indexOf(missionId);
    const m = GameState.state.mission;
    m.completed = MISSION_ORDER.slice(0, idx);
    m.id = missionId;
    m.step = 0;
    m.progress = {};
    m.active = false;
    GameState.state.xp = m.completed.reduce((sum, id) => sum + (MISSIONS[id].reward.xp || 0), 0);
    m.completed.forEach((id) => (MISSIONS[id].reward.memories || []).forEach((mem) => GameState.unlockMemory(mem)));
    GameState.save();
    EventBus.emit('mission:updated');
  }
}

const MissionManager = new MissionManagerClass();
export default MissionManager;
export { MISSIONS, MISSION_ORDER };
