// ============================================================
//  MISSION 007: THE GREAT GETAWAY
//  City: a taxi stand by the beach -> the taxi pop-up (TaxiScene).
//  The trip places are TripScene (data/trips.js + data/maps/trips.js).
//  Home: show Ishi the finished scrapbook.
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import { DIALOGUE } from '../data/dialogue.js';
import { TILE } from '../config.js';
import { live } from './index.js';

const STAND = { x: 50, y: 19.9 }; // tiles

export default {
  id: 'm007',
  setupScene(scene) {
    if (scene.__m007) return;
    const key = scene.scene.key;
    const reached = MissionManager.isReached('m007') || live('m007');
    if (key === 'City' && reached) {
      scene.__m007 = true;
      setupTaxiStand(scene);
    }
    if (key === 'Apartment' && live('m007')) {
      scene.__m007 = true;
      setupHome(scene);
    }
  },
};

function setupTaxiStand(scene) {
  const x = STAND.x * TILE;
  const y = STAND.y * TILE;
  scene.addProp({ type: 'taxi_sign', x: x - 22, y, collide: [6, 4] });
  scene.addProp({ type: 'taxi_parked', x: x + 10, y, collide: [40, 8] });
  scene.addInteractable({
    x: x - 4,
    y: y + 8,
    priority: 1,
    label: 'Take a taxi',
    action: () => scene.openPopup('Taxi', {}),
  });
}

function setupHome(scene) {
  scene.onTalk('girlfriend', () => {
    if (!MissionManager.isActive('m007')) return false;
    if (MissionManager.isObjective('show')) {
      scene.talkTo(scene.gf, 'm007_show', {
        onEnd: () =>
          scene.openPopup('Scrapbook', {
            onClose: () =>
              scene.talkTo(scene.gf, 'm007_after', {
                onEnd: () => {
                  if (scene.heartBurst) scene.heartBurst();
                  EventBus.emit('npc:talk', 'girlfriend_scrapbook');
                },
              }),
          }),
      });
      return true;
    }
    const pool = DIALOGUE.m007_nag;
    const i = GameState.getFlag('m7_nag') || 0;
    GameState.setFlag('m7_nag', i + 1);
    scene.talkTo(scene.gf, pool[i % pool.length]);
    return true;
  });
}
