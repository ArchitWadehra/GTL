// ============================================================
//  MISSION SCRIPT TEMPLATE
//
//  Mission DATA (title, objectives, rewards) lives in data/missions.js.
//  A mission SCRIPT adds the things a mission needs inside locations:
//  extra people, items to pick up, places to drop them, mini-games...
//
//  setupScene(scene) runs every time a location is built. Check
//  scene.scene.key to see which location it is, and the mission state
//  to decide what to add. Useful helpers on `scene`:
//
//    scene.addNPC({ id, x, y, facing })            a person
//    scene.addInteractable({ x, y, label, action }) "E" prompt
//    scene.addCarryable({ id, item, x, y })        pick-up-able thing
//    scene.addDropZone({ x, y, accepts, label })   where to drop it
//    scene.startMinigame('id')                     run a mini-game
//    scene.say('dialogueId')                       conversation
//    runCutscene(scene, [ ...steps ])              see systems/Cutscene.js
//
//  Then emit events so objectives complete, e.g.
//    EventBus.emit('story:event', 'm002:all_clean')
// ============================================================

// import MissionManager from '../systems/MissionManager.js';
// import EventBus from '../systems/EventBus.js';

export default {
  id: 'mXXX',
  setupScene(/* scene */) {
    // if (scene.scene.key !== 'Apartment') return;
    // if (!MissionManager.isActive('mXXX')) return;
    // ...
  },
};
