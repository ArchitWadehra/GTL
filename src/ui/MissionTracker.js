import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import { MISSIONS } from '../data/missions.js';
import { drawPanel, text, fillNames } from './widgets.js';

// Top-left panel listing the current mission's objectives.
export default class MissionTracker {
  constructor(scene) {
    this.scene = scene;
    this.c = scene.add.container(16, 16).setDepth(50);
    this.g = scene.add.graphics();
    this.c.add(this.g);
    this.items = [];
    this.refresh();
  }

  clearItems() {
    this.items.forEach((i) => i.destroy());
    this.items = [];
  }

  add(obj) {
    this.items.push(obj);
    this.c.add(obj);
    return obj;
  }

  refresh() {
    this.clearItems();
    this.g.clear();
    const W = 380;
    const state = GameState.state.mission;
    const mission = MissionManager.current;
    let y = 14;
    if (!mission) {
      if (!state.completed.length) {
        this.c.setVisible(false);
        return;
      }
      this.c.setVisible(true);
      this.add(text(this.scene, 16, y, 'FREE ROAM', 8, '#ff7eb6'));
      y += 18;
      this.add(text(this.scene, 16, y, 'OCEAN DRIVE', 16, '#ffe07a'));
      y += 28;
      this.add(text(this.scene, 16, y, 'More missions coming soon...', 8, '#c8b4f0'));
      y += 16;
      this.add(text(this.scene, 16, y, 'Explore. Talk to people.', 8, '#9c86b8'));
      y += 22;
      drawPanel(this.g, 0, 0, W, y, { alpha: 0.85 });
      this.g.setDepth(0);
      this.c.sendToBack(this.g);
      return;
    }
    this.c.setVisible(true);
    this.add(text(this.scene, 16, y, `MISSION ${mission.number}`, 8, '#ff7eb6'));
    y += 18;
    this.add(text(this.scene, 16, y, mission.title, 16, '#ffe07a'));
    y += 30;
    const step = state.step;
    mission.objectives.forEach((o, i) => {
      if (i > step) return;
      const done = i < step;
      const t = this.add(
        text(this.scene, 16, y, `${done ? '+' : '>'} ${fillNames(o.text)}`, 8, done ? '#7cf2a5' : '#fff4ea'),
      );
      if (done) t.setAlpha(0.7);
      else {
        this.scene.tweens.add({ targets: t, x: 20, duration: 400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
        this.current = t;
      }
      y += 18;
      if (!done && o.hint) {
        this.add(text(this.scene, 32, y, fillNames(o.hint), 8, '#9c86b8'));
        y += 16;
      }
    });
    y += 6;
    this.add(text(this.scene, W - 16, 14, `${step}/${mission.objectives.length}`, 8, '#5ce1e6').setOrigin(1, 0));
    drawPanel(this.g, 0, 0, W, y, { alpha: 0.85 });
    this.c.sendToBack(this.g);
  }

  flash() {
    const t = text(this.scene, 16 + 190, 16 + 140, 'OBJECTIVE COMPLETE', 16, '#7cf2a5').setOrigin(0.5).setDepth(60);
    t.setScale(0.5);
    this.scene.tweens.add({ targets: t, scale: 1, duration: 250, ease: 'Back.out' });
    this.scene.tweens.add({ targets: t, alpha: 0, y: '-=20', delay: 1400, duration: 500, onComplete: () => t.destroy() });
  }
}

export { MISSIONS };
