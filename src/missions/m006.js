// ============================================================
//  MISSION 006: DANCE LIKE NOBODY'S WATCHING
//  City: a hidden door in the alley behind the Hyryder block
//  (keypad mini-game 'club_keypad', the code is their date).
//  Club: teach Ishi the hook step ('saree_lesson'), then dance
//  to Chunnari Chunnari ('chunnari_dance') and end with a spin.
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { TILE } from '../config.js';
import { runCutscene } from '../systems/Cutscene.js';
import { addPerson, hearts } from './helpers.js';

const DOOR = { x: 25, y: 6.4 }; // tiles, the alley off Ocean Drive

export default {
  id: 'm006',
  setupScene(scene) {
    const key = scene.scene.key;
    if (key === 'City' && !scene.__m006) {
      scene.__m006 = true;
      setupDoor(scene);
    }
    if (key === 'Club' && !scene.__m006) {
      scene.__m006 = true;
      setupClub(scene);
    }
  },
};

function setupDoor(scene) {
  const x = DOOR.x * TILE;
  const y = DOOR.y * TILE;
  scene.addProp({ type: 'alley_door', x, y: 5.9 * TILE });
  const glow = scene.addGlow(x, 5.9 * TILE - 18, 0xff3d8b, 0.8, 0.5, true);
  const showGlow = () => glow.setVisible(MissionManager.isReached('m006') && !GameState.getFlag('m6_door_open'));
  showGlow();
  scene.time.addEvent({ delay: 500, loop: true, callback: showGlow });
  scene.addInteractable({
    x,
    y,
    priority: 1,
    label: () => (GameState.getFlag('m6_door_open') ? 'Go into the club' : 'Knock on the door'),
    action: () => {
      if (!MissionManager.isReached('m006')) {
        return scene.say([{ speaker: 'thought', text: 'A metal door with a keypad. Somebody inside is playing very loud music.' }]);
      }
      if (GameState.getFlag('m6_door_open')) return scene.goTo('Club', 'door');
      const keypad = () =>
        scene.startMinigame('club_keypad', (ok) => {
          if (!ok) return;
          GameState.setFlag('m6_door_open', true);
          AudioManager.sfx('door');
          scene.time.delayedCall(300, () => scene.say('m006_door_open'));
        });
      if (MissionManager.isObjective('find_door')) {
        return scene.say('m006_door', {
          onEnd: () => {
            EventBus.emit('story:event', 'm006:door_found');
            keypad();
          },
        });
      }
      keypad();
    },
  });
}

function setupClub(scene) {
  const done = MissionManager.isCompleted('m006');
  if (!MissionManager.isReached('m006')) return;
  AudioManager.playFile('songs/chunnari.mp3', 'chunnari');

  const ishi = addPerson(scene, {
    id: 'ishi_club',
    x: 184,
    y: 122,
    facing: 'down',
    label: 'Talk to Ishi',
    onTalk: (npc) => {
      if (MissionManager.isObjective('teach')) {
        return scene.talkTo(npc, 'm006_teach_before', {
          onEnd: () =>
            scene.startMinigame('saree_lesson', (ok) => {
              AudioManager.playFile('songs/chunnari.mp3', 'chunnari');
              if (ok) scene.time.delayedCall(300, () => scene.talkTo(npc, 'm006_teach_after'));
            }),
        });
      }
      if (MissionManager.isObjective('dance')) {
        return scene.talkTo(npc, 'm006_dance_before', {
          onEnd: () =>
            scene.startMinigame('chunnari_dance', (ok) => {
              AudioManager.playFile('songs/chunnari.mp3', 'chunnari');
              if (ok) scene.time.delayedCall(300, () => spin(scene, npc));
            }),
        });
      }
      scene.talkTo(npc, done ? 'm006_after' : 'm006_arrive');
    },
  });

  if (MissionManager.isActive('m006') && !GameState.getFlag('m6_arrived')) {
    GameState.setFlag('m6_arrived', true);
    scene.time.delayedCall(900, () => scene.talkTo(ishi, 'm006_arrive'));
  }
}

// the big finish: he holds her hand up and she twirls (two full turns)
function spin(scene, ishi) {
  const p = scene.player;
  runCutscene(scene, [
    { fadeOut: 300 },
    {
      call: (sc, next) => {
        p.setPosition(ishi.x - 14, ishi.y);
        p.face('right');
        ishi.face('left');
        next();
      },
    },
    { fadeIn: 300 },
    {
      call: (sc, next) => {
        const order = ['down', 'right', 'up', 'left'];
        let i = 0;
        const y0 = ishi.y;
        sc.time.addEvent({
          delay: 110,
          repeat: 8,
          callback: () => {
            ishi.face(order[i % 4]);
            ishi.y = y0 - (i % 2 ? 1 : 0);
            i++;
            if (i > 8) {
              ishi.y = y0;
              ishi.face('left');
              AudioManager.sfx('heart');
              hearts(sc, ishi.x, ishi.y - 20, 20);
              sc.time.delayedCall(600, next);
            }
          },
        });
      },
    },
    { say: 'm006_spin' },
  ], () => EventBus.emit('story:event', 'm006:dip'));
}
