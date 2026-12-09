// ============================================================
//  THE ROOFTOP PARTY: after the finale, the friends show up.
//  Positions are pixels on the rooftop. Lines: data/dialogue.js
//  (keys friend_<id>). Fireworks keep going in the sky.
// ============================================================
import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';

export const FRIENDS = [
  // Mehek + Archit at one table
  { id: 'mehek', x: 56, y: 196, facing: 'right' },
  { id: 'archit', x: 84, y: 196, facing: 'left' },
  // Adarsh, standing, hands up, jumping
  { id: 'adarsh', x: 140, y: 112, facing: 'down', jump: true },
  // the poker table
  { id: 'mardav', x: 262, y: 102, facing: 'down' },
  { id: 'karni', x: 238, y: 116, facing: 'right' },
  { id: 'ayush', x: 286, y: 116, facing: 'left' },
  { id: 'ankur', x: 262, y: 134, facing: 'up' },
  // Nikhil + Suvarchala at another table, clapping
  { id: 'nikhil', x: 176, y: 196, facing: 'right', clap: true },
  { id: 'suvarchala', x: 204, y: 196, facing: 'left', clap: true },
  // Aish with the champagne
  { id: 'aish', x: 114, y: 130, facing: 'down', glass: true },
];

export const PARTY_PROPS = [
  { type: 'cafe_table', x: 70, y: 200, collide: [14, 6] },
  { type: 'cafe_table', x: 190, y: 200, collide: [14, 6] },
  { type: 'poker_table', x: 262, y: 122, collide: [38, 12] },
];

// A firework: a rocket goes up, then bursts into sparks.
export function firework(scene, x, y) {
  const colors = [0xff3d8b, 0xffe07a, 0x5ce1e6, 0x7cf2a5, 0xc59bff, 0xffffff];
  const color = Phaser.Utils.Array.GetRandom(colors);
  const rocket = scene.add.circle(x, 90, 0.8, 0xfff0d0).setDepth(2950).setBlendMode(Phaser.BlendModes.ADD);
  scene.tweens.add({
    targets: rocket,
    y,
    duration: 650,
    ease: 'Quad.out',
    onComplete: () => {
      rocket.destroy();
      AudioManager.sfx('firework');
      const flash = scene.add.image(x, y, 'glow').setTint(color).setBlendMode(Phaser.BlendModes.ADD).setScale(2.4).setAlpha(0.8).setDepth(2949);
      scene.tweens.add({ targets: flash, alpha: 0, scale: 3.4, duration: 900, onComplete: () => flash.destroy() });
      const n = 36;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const r = Phaser.Math.Between(22, 34);
        const s = scene.add.circle(x, y, 1.3, i % 3 ? color : 0xffffff).setDepth(2951).setBlendMode(Phaser.BlendModes.ADD);
        scene.tweens.add({
          targets: s,
          x: x + Math.cos(a) * r,
          y: y + Math.sin(a) * r + 8,
          alpha: 0,
          duration: Phaser.Math.Between(1200, 1700),
          ease: 'Quad.out',
          onComplete: () => s.destroy(),
        });
      }
    },
  });
}

// Fireworks over the skyline, every `every` ms (returns the timer)
export function startFireworks(scene, every = 900) {
  const fire = () => {
    const cam = scene.cameras.main;
    const view = cam.worldView;
    const x = Phaser.Math.Between(Math.max(10, view.x + 20), Math.min(310, view.x + view.width - 20));
    firework(scene, x, Phaser.Math.Between(Math.max(14, view.y + 10), 52));
  };
  fire();
  scene.time.delayedCall(every / 2, fire);
  return scene.time.addEvent({ delay: every, loop: true, callback: fire });
}
