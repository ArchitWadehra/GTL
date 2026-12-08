// ============================================================
//  MISSION 008: THE GREAT REVERSAL
//  Home: Ishi teaches her reversed language (quiz mini-game
//  'great_reversal' in data/minigames.js), then wants panda thaani
//  from the fridge.
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { live } from './index.js';

export default {
  id: 'm008',
  setupScene(scene) {
    if (scene.scene.key !== 'Apartment' || !live('m008') || scene.__m008) return;
    scene.__m008 = true;

    // the fridge: panda thaani
    scene.addInteractable({
      x: 309,
      y: 70,
      priority: 1,
      label: 'Get the panda thaani',
      enabled: () => MissionManager.isObjective('water') && !GameState.hasItem('cold_water'),
      action: () => {
        GameState.addItem('cold_water');
        AudioManager.sfx('pickup');
        EventBus.emit('ui:toast', 'GOT: PANDA THAANI', 'item_water');
        EventBus.emit('item:collect', 'cold_water');
        scene.time.delayedCall(500, () => scene.say('m008_fridge'));
      },
    });

    scene.onTalk('girlfriend', () => {
      if (!MissionManager.isActive('m008')) return false;
      const gf = scene.gf;
      if (MissionManager.isObjective('decode')) {
        scene.talkTo(gf, 'm008_lesson', {
          onEnd: () =>
            scene.startMinigame('great_reversal', (won) => {
              if (won) scene.time.delayedCall(300, () => scene.talkTo(gf, 'm008_passed'));
            }),
        });
        return true;
      }
      if (MissionManager.isObjective('give') && GameState.hasItem('cold_water')) {
        scene.talkTo(gf, 'm008_give', {
          onEnd: () => {
            GameState.removeItem('cold_water');
            if (scene.heartBurst) scene.heartBurst();
            EventBus.emit('npc:talk', 'girlfriend_water');
          },
        });
        return true;
      }
      scene.talkTo(gf, 'm008_waiting');
      return true;
    });
  },
};
