// Every mission script, in story order. A location calls
// setupMissionScripts(this) once it is built (see BaseWorldScene).
// Mission 001 is handled directly inside ApartmentScene / FlowerShopScene.
import MissionManager from '../systems/MissionManager.js';
import m002 from './m002.js';
import m003 from './m003.js';
import m004 from './m004.js';
import m005 from './m005.js';
import m006 from './m006.js';
import m007 from './m007.js';
import m008 from './m008.js';
import m009 from './m009.js';
import m010 from './m010.js';

export const MISSION_SCRIPTS = [m002, m003, m004, m005, m006, m007, m008, m009, m010];

// true while a mission is running, or is the next one about to start
export function live(id) {
  if (MissionManager.isCompleted(id)) return false;
  if (MissionManager.isActive(id)) return true;
  const up = MissionManager.upcoming;
  return !!up && up.id === id && up.status === 'ready';
}

// Each script should only set itself up once per scene visit
export function setupMissionScripts(scene) {
  MISSION_SCRIPTS.forEach((script) => {
    try {
      if (script.setupScene) script.setupScene(scene);
    } catch (e) {
      console.error(`Mission script ${script.id} failed in ${scene.scene.key}`, e);
    }
  });
}
