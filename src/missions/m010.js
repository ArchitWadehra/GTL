// ============================================================
//  MISSION 010: THE REASON BEHIND IT ALL (the finale)
//  City: open the post box with the key from the Department of
//  Telepathy -> a pen drive + a note. Then Social Cafe (its door
//  opens now), up the stairs to the Skyline Bar (RooftopScene),
//  where Ishi is waiting. The video and letter: data/finale.js
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { TILE } from '../config.js';
import { live } from './index.js';

const POSTBOX = { x: 1.4, y: 12.8 }; // tiles (the mailbox on Ocean Drive)

export default {
  id: 'm010',
  setupScene(scene) {
    if (scene.scene.key !== 'City' || !live('m010') || scene.__m010) return;
    scene.__m010 = true;
    scene.addInteractable({
      x: POSTBOX.x * TILE,
      y: POSTBOX.y * TILE + 4,
      priority: 1,
      label: 'Open the post box',
      enabled: () => MissionManager.isObjective('postbox'),
      action: () => {
        if (!GameState.hasItem('postbox_key')) return scene.say('m010_postbox_locked');
        GameState.removeItem('postbox_key');
        GameState.addItem('pendrive');
        AudioManager.sfx('door');
        EventBus.emit('ui:toast', 'GOT: PEN DRIVE + NOTE', 'item_pendrive');
        scene.time.delayedCall(500, () =>
          scene.say('m010_postbox', { onEnd: () => EventBus.emit('story:event', 'postbox_open') }),
        );
      },
    });
  },
};
