// ============================================================
//  MISSION 002: OPERATION: CLEAN SWEEP
//  The apartment is a mess. Laundry -> hamper, grab the duster,
//  dust 4 things, snack trash -> bin, then show Ishi.
//  Positions are in pixels inside the apartment (see data/maps/apartment.js).
// ============================================================
import Phaser from 'phaser';
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { live } from './index.js';

export const LAUNDRY = [
  { id: 'm2_sock', item: 'sock', x: 140, y: 150 },
  { id: 'm2_tshirt', item: 'tshirt', x: 40, y: 84 },
  { id: 'm2_jeans', item: 'jeans', x: 112, y: 104 },
  { id: 'm2_hoodie', item: 'hoodie', x: 226, y: 150 },
  { id: 'm2_towel', item: 'towel', x: 196, y: 186 },
];
export const TRASH = [
  { id: 'm2_wrapper', item: 'wrapper', x: 92, y: 132 },
  { id: 'm2_pizzabox', item: 'pizzabox', x: 186, y: 118 },
  { id: 'm2_can', item: 'can', x: 276, y: 146 },
  { id: 'm2_chips', item: 'chips', x: 58, y: 178 },
];
// dust clouds: where they show (x, y) and where you stand to dust them (ix, iy)
export const DUST = [
  { id: 'tv', name: 'the TV', x: 140, y: 56, ix: 140, iy: 84 },
  { id: 'shelf', name: 'the bookshelf', x: 188, y: 46, ix: 188, iy: 74 },
  { id: 'nightstand', name: 'the nightstand', x: 62, y: 56, ix: 62, iy: 76 },
  { id: 'table', name: 'the dining table', x: 254, y: 108, ix: 254, iy: 132 },
];
const HAMPER = { x: 78, y: 112 };
const BIN = { x: 290, y: 92 };
const DUSTER = { x: 236, y: 52, ix: 236, iy: 72 };

const on = (obj) => () => MissionManager.isObjective(obj);

export default {
  id: 'm002',
  setupScene(scene) {
    if (scene.scene.key !== 'Apartment' || !live('m002') || scene.__m002) return;
    scene.__m002 = true;

    // laundry -> hamper
    scene.addProp({ type: 'hamper', x: HAMPER.x, y: HAMPER.y, collide: [14, 6] });
    LAUNDRY.forEach((l) => scene.addCarryable({ ...l, when: on('laundry') }));
    scene.addDropZone({ x: HAMPER.x, y: HAMPER.y + 4, accepts: 'laundry', label: 'Toss it in the hamper' });

    // the duster
    if (!GameState.hasItem('duster') && !GameState.getFlag('m2_duster')) {
      const d = scene.add.image(DUSTER.x, DUSTER.y, 'item_duster').setOrigin(0.5, 1).setDepth(DUSTER.y + 40);
      scene.addInteractable({
        x: DUSTER.ix,
        y: DUSTER.iy,
        priority: 1,
        label: 'Grab the feather duster',
        enabled: () => d.visible && MissionManager.isObjective('duster'),
        action: () => {
          d.setVisible(false);
          GameState.addItem('duster');
          GameState.setFlag('m2_duster', true);
          EventBus.emit('ui:toast', 'GOT: FEATHER DUSTER', 'item_duster');
          EventBus.emit('item:collect', 'duster');
        },
      });
    }

    // dust clouds
    DUST.forEach((spot) => {
      if (GameState.getFlag(`dusted_${spot.id}`)) return;
      const cloud = scene.add.image(spot.x, spot.y, 'dust').setDepth(spot.y + 60).setAlpha(0.85);
      scene.tweens.add({ targets: cloud, alpha: 0.6, y: spot.y - 1, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      scene.addInteractable({
        x: spot.ix,
        y: spot.iy,
        priority: 1,
        label: `Dust ${spot.name}`,
        enabled: () => cloud.active && MissionManager.isObjective('dust'),
        action: () => dustOff(scene, cloud, spot),
      });
    });

    // snack trash -> bin
    scene.addProp({ type: 'trash_bin', x: BIN.x, y: BIN.y, collide: [12, 6] });
    TRASH.forEach((t) => scene.addCarryable({ ...t, when: on('trash') }));
    scene.addDropZone({ x: BIN.x, y: BIN.y + 4, accepts: 'trash', label: 'Bin it' });

    // Ishi supervises
    scene.onTalk('girlfriend', () => {
      if (!MissionManager.isActive('m002')) return false;
      const gf = scene.gf;
      if (MissionManager.isObjective('show_gf')) {
        scene.talkTo(gf, 'm002_inspect', {
          onEnd: () => {
            scene.moodOverride = null;
            scene.updateMood();
            if (scene.heartBurst) scene.heartBurst();
            EventBus.emit('npc:talk', 'girlfriend_clean');
          },
        });
        return true;
      }
      const lines = ['m002_nag_1', 'm002_nag_2', 'm002_nag_3'];
      const i = GameState.getFlag('m2_nag') || 0;
      GameState.setFlag('m2_nag', i + 1);
      scene.talkTo(gf, lines[i % lines.length]);
      return true;
    });
    if (MissionManager.isActive('m002') || live('m002')) {
      scene.moodOverride = 'emote_exclaim';
      if (scene.updateMood) scene.updateMood();
    }
  },
};

function dustOff(scene, cloud, spot) {
  const p = scene.player;
  GameState.setFlag(`dusted_${spot.id}`, true);
  AudioManager.sfx('step');
  scene.tweens.add({ targets: p, x: p.x + 2, duration: 50, yoyo: true, repeat: 3 });
  for (let i = 0; i < 12; i++) {
    const puff = scene.add.image(spot.x, spot.y, 'sparkle').setDepth(7000).setTint(0xd0c8dc);
    scene.tweens.add({
      targets: puff,
      x: spot.x + Phaser.Math.Between(-20, 20),
      y: spot.y + Phaser.Math.Between(-16, 6),
      alpha: 0,
      duration: 600,
      onComplete: () => puff.destroy(),
    });
  }
  scene.tweens.add({ targets: cloud, alpha: 0, scale: 1.6, duration: 400, onComplete: () => cloud.destroy() });
  AudioManager.sfx('pickup');
  EventBus.emit('story:event', `dust_${spot.id}`, { tag: 'dust' });
}
