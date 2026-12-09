// ============================================================
//  MISSION 005: TWO PLAYER MODE
//  The Player Two Arcade: five machines, each a mini-game tagged
//  'arcade' in data/minigames.js. Win all five, then give Ishi the bunny.
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import { DIALOGUE } from '../data/dialogue.js';
import { addPerson, nextLine, hearts } from './helpers.js';

// the machines: where to stand, which mini-game, what Ishi says first
const MACHINES = [
  { id: 'arcade_door', x: 40, y: 92, label: 'Play IT TAKES TWO DOORS', say: 'arcade_game_door', glow: [40, 60, 0xff9ec4] },
  { id: 'arcade_racer', x: 84, y: 92, label: 'Play OCEAN DRIVE RACER', say: 'arcade_game_racer', glow: [84, 60, 0x5ce1e6] },
  { id: 'arcade_hockey', x: 160, y: 128, label: 'Play AIR HOCKEY', say: 'arcade_game_hockey', glow: [160, 112, 0xbfe8ff] },
  { id: 'arcade_claw', x: 280, y: 96, label: 'Play THE CLAW', say: 'arcade_game_claw', glow: [280, 60, 0xff3d8b] },
  { id: 'arcade_dance', x: 250, y: 150, label: 'Play DANCE PAD', say: 'arcade_game_dance', glow: [250, 146, 0x7cf2a5] },
];

const won = (id) => !!GameState.getFlag(`m5_${id}`);

export default {
  id: 'm005',
  setupScene(scene) {
    if (scene.scene.key !== 'Arcade' || scene.__m005) return;
    scene.__m005 = true;
    const done = MissionManager.isCompleted('m005');

    const ishi = addPerson(scene, {
      id: 'girlfriend',
      x: 120,
      y: 140,
      facing: 'down',
      label: 'Talk to Ishi',
      onTalk: (npc) => {
        if (MissionManager.isObjective('cash_in')) {
          scene.talkTo(npc, 'm005_done', {
            onEnd: () => {
              hearts(scene, npc.x, npc.y - 24);
              EventBus.emit('npc:talk', 'arcade_done');
            },
          });
          return;
        }
        if (MissionManager.isObjective('games')) return scene.talkTo(npc, nextLine('m5_tip', DIALOGUE.m005_tips));
        scene.talkTo(npc, [{ speaker: 'girlfriend', mood: 'happy', text: done ? 'Rematch? Air hockey? I promise to destroy you gently.' : 'Player two, reporting for duty.' }]);
      },
    });

    // glowing machines
    MACHINES.forEach((m) => {
      const glow = scene.addGlow(m.glow[0], m.glow[1], m.glow[2], 1.4, 0.45);
      const refresh = () => glow.setVisible(!won(m.id) && MissionManager.isReached('m005'));
      refresh();
      scene.addInteractable({
        x: m.x,
        y: m.y,
        priority: 1,
        label: m.label,
        action: () => {
          ishi.face && ishi.face('right');
          scene.talkTo(ishi, m.say, {
            onEnd: () =>
              scene.startMinigame(m.id, (ok) => {
                if (ok) GameState.setFlag(`m5_${m.id}`, true);
                refresh();
                if (ok && MissionManager.isObjective('games')) scene.time.delayedCall(300, () => scene.talkTo(ishi, 'm005_more'));
              }),
          });
        },
      });
    });

    // first time in: Ishi says hi
    if (MissionManager.isActive('m005') && !GameState.getFlag('m5_arrived')) {
      GameState.setFlag('m5_arrived', true);
      scene.time.delayedCall(900, () => scene.talkTo(ishi, 'm005_arrive'));
    }
  },
};
