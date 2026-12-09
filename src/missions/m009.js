// ============================================================
//  MISSION 009: THE DEPARTMENT OF TELEPATHY
//  Floor 42 of Skyline Tower (the left elevator in the lobby).
//  Officer Sharma runs three tests: signals ('telepathy_signals'),
//  five missing screws, and the word ('telepathy_word').
//  The approval comes with a huge box and one tiny key.
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { DIALOGUE } from '../data/dialogue.js';
import { runCutscene } from '../systems/Cutscene.js';
import { addPerson, nextLine, hearts } from './helpers.js';

// where the five screws are hiding (pixels)
const SCREWS = [
  [96, 176],
  [236, 168],
  [300, 108],
  [18, 100],
  [128, 140],
];

export default {
  id: 'm009',
  setupScene(scene) {
    if (scene.scene.key !== 'Telepathy' || scene.__m009) return;
    scene.__m009 = true;
    const done = () => MissionManager.isCompleted('m009');

    const officer = addPerson(scene, {
      id: 'officer',
      x: 160,
      y: 88,
      facing: 'down',
      label: 'Talk to Officer Sharma',
      onTalk: (npc) => {
        if (MissionManager.isObjective('officer')) {
          return scene.talkTo(npc, 'officer_intro', { onEnd: () => EventBus.emit('npc:talk', 'officer_intro') });
        }
        if (MissionManager.isObjective('signals')) {
          return scene.talkTo(npc, 'officer_test1', {
            onEnd: () =>
              scene.startMinigame('telepathy_signals', (ok) => {
                if (ok) scene.time.delayedCall(300, () => scene.talkTo(npc, 'officer_test2'));
              }),
          });
        }
        if (MissionManager.isObjective('screws')) return scene.talkTo(npc, 'officer_screws_wait');
        if (MissionManager.isObjective('word')) {
          return scene.talkTo(npc, 'officer_test3', {
            onEnd: () =>
              scene.startMinigame('telepathy_word', (ok) => {
                if (ok) scene.time.delayedCall(300, () => approve(scene));
              }),
          });
        }
        if (MissionManager.isObjective('approved')) return approve(scene);
        scene.talkTo(npc, done() ? 'officer_after' : [{ speaker: 'officer', mood: 'neutral', text: 'No appointment. Next.' }]);
      },
    });
    // the officer sits behind the desk: talk to him from the front
    scene.interactables[scene.interactables.length - 1].y = 120;
    scene.interactables[scene.interactables.length - 1].promptY = () => officer.y - 40;

    if (MissionManager.isReached('m009')) {
      addPerson(scene, {
        id: 'girlfriend',
        x: 204,
        y: 132,
        facing: 'left',
        label: 'Talk to Ishi',
        onTalk: (npc) => scene.talkTo(npc, nextLine('m9_ishi', DIALOGUE.m009_ishi)),
      });
    }

    // the screws (only while that test is running)
    SCREWS.forEach(([x, y], i) => {
      const flag = `m9_screw_${i}`;
      if (GameState.getFlag(flag)) return;
      const img = scene.add.image(x, y, 'screw').setDepth(y - 1);
      const glint = scene.addGlow(x, y - 3, 0xfff0a0, 0.35, 0.5, true);
      const show = () => MissionManager.isObjective('screws') && !GameState.getFlag(flag);
      const refresh = () => {
        img.setVisible(show());
        glint.setVisible(show());
      };
      refresh();
      scene.time.addEvent({ delay: 500, loop: true, callback: refresh });
      scene.addInteractable({
        x,
        y,
        priority: 1,
        label: 'Pick up the screw',
        enabled: show,
        action: () => {
          GameState.setFlag(flag, true);
          refresh();
          AudioManager.sfx('pickup');
          EventBus.emit('ui:toast', 'GOT: A SCREW', 'screw');
          scene.say(nextLine('m9_screw_line', DIALOGUE.screw_lines), {
            onEnd: () => EventBus.emit('story:event', `screw_${i}`, { tag: 'screw' }),
          });
        },
      });
    });
  },
};

// the big stamp, the huge box, the tiny key
function approve(scene) {
  let box;
  runCutscene(
    scene,
    [
      {
        call: (sc, next) => {
          box = sc.add.image(160, 150, 'big_box').setOrigin(0.5, 1).setDepth(150).setAlpha(0);
          sc.tweens.add({ targets: box, alpha: 1, y: 156, duration: 500, onComplete: () => next() });
        },
      },
      { say: 'officer_approved' },
      {
        call: (sc, next) => {
          hearts(sc, 160, 120, 12);
          sc.tweens.add({ targets: box, alpha: 0, duration: 600, onComplete: () => { box.destroy(); next(); } });
        },
      },
    ],
    () => EventBus.emit('story:event', 'm009:approved'),
  );
}
