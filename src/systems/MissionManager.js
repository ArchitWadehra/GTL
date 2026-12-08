import EventBus from './EventBus.js';
import GameState from './GameState.js';
import { MISSIONS, MISSION_ORDER } from '../data/missions.js';

// Listens for gameplay events and moves the current mission forward.
// Gameplay code only needs to emit simple events, e.g.:
//   EventBus.emit('scene:enter', 'FlowerShop')
//   EventBus.emit('npc:talk', 'shopkeeper')
//   EventBus.emit('item:collect', 'bouquet_roses')
//   EventBus.emit('zone:enter', 'flowershop_front')
class MissionManagerClass {
  constructor() {
    this.ready = false;
  }

  init() {
    if (this.ready) return;
    this.ready = true;
    EventBus.on('scene:enter', (id) => this.handle('scene', id));
    EventBus.on('npc:talk', (id) => this.handle('talk', id));
    EventBus.on('item:collect', (id) => this.handle('collect', id));
    EventBus.on('zone:enter', (id) => this.handle('zone', id));
  }

  get current() {
    const m = GameState.state.mission;
    if (!m || !m.active) return null;
    return MISSIONS[m.id] || null;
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

  // Has the given objective of the current mission been passed already?
  isPast(objectiveId) {
    const mission = this.current;
    if (!mission) return GameState.state.mission.completed.length > 0;
    const idx = mission.objectives.findIndex((o) => o.id === objectiveId);
    return idx >= 0 && GameState.state.mission.step > idx;
  }

  start(missionId) {
    GameState.state.mission.id = missionId;
    GameState.state.mission.step = 0;
    GameState.state.mission.active = true;
    GameState.save();
    EventBus.emit('mission:started', MISSIONS[missionId]);
    EventBus.emit('mission:updated');
  }

  handle(type, id) {
    const obj = this.currentObjective;
    if (!obj) return;
    const t = obj.trigger;
    if (t.type !== type) return;
    let match = t.id === id;
    // collect triggers can match an item's tag (e.g. any 'bouquet')
    if (!match && type === 'collect') match = GameState.hasItemTag(t.id) && id && id.startsWith(t.id);
    if (!match) return;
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
    // queue the next mission, if one exists
    const nextIdx = MISSION_ORDER.indexOf(mission.id) + 1;
    m.next = MISSION_ORDER[nextIdx] || null;
    GameState.save();
    EventBus.emit('mission:updated');
    EventBus.emit('mission:complete', mission);
  }

  isCompleted(id) {
    return GameState.state.mission.completed.includes(id);
  }
}

const MissionManager = new MissionManagerClass();
export default MissionManager;
