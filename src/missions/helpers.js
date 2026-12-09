// Small helpers shared by the mission scripts.
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';

// Put a person in a location who can be talked to.
//   onTalk(npc) runs when you press E next to them.
export function addPerson(scene, { id, x, y, facing = 'down', label, onTalk }) {
  const npc = scene.addNPC({ id, x, y, facing });
  scene.people[id] = npc;
  scene.addInteractable({
    x: () => npc.x,
    y: () => npc.y - 4,
    promptY: () => npc.y - 40,
    priority: 2,
    label: label || `Talk to ${npc.name}`,
    action: () => onTalk(npc),
  });
  return npc;
}

// Cycle through a list of conversations, remembering where we are.
export function nextLine(flag, pool) {
  const i = GameState.getFlag(flag) || 0;
  GameState.setFlag(flag, i + 1);
  return pool[i % pool.length];
}

// A burst of hearts above someone
export function hearts(scene, x, y, n = 14) {
  AudioManager.sfx('heart');
  for (let i = 0; i < n; i++) {
    const h = scene.add.image(x, y, 'heart').setDepth(7000);
    scene.tweens.add({
      targets: h,
      x: x + (Math.random() * 60 - 30),
      y: y - 30 - Math.random() * 40,
      alpha: 0,
      duration: 700 + Math.random() * 600,
      delay: i * 40,
      onComplete: () => h.destroy(),
    });
  }
}
