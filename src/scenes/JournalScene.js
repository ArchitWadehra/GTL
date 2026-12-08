import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import MissionManager, { MISSIONS } from '../systems/MissionManager.js';
import { ACTS, JOURNAL_SHOW_FUTURE } from '../data/story.js';
import { MEMORIES } from '../data/memories.js';
import { text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// "STORY" page from the pause menu: every act and mission and how far you are.
export default class JournalScene extends Phaser.Scene {
  constructor() {
    super('Journal');
  }

  init(data) {
    this.from = data.from || null;
    this.world = data.world || null;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.8).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 40, 30, W - 80, H - 60, { border: 0x5ce1e6 });
    text(this, 72, 56, 'THE STORY SO FAR', 24, '#ffe07a').setStroke('#ff3d8b', 6);
    const mems = MEMORIES.filter((m) => GameState.hasMemory(m.id)).length;
    const done = GameState.state.mission.completed.length;
    text(this, W - 72, 58, `MISSIONS ${done}/${Object.keys(MISSIONS).length}`, 8, '#5ce1e6').setOrigin(1, 0);
    text(this, W - 72, 76, `MEMORIES ${mems}/${MEMORIES.length}`, 8, '#ff7eb6').setOrigin(1, 0);

    const cols = [[ACTS[0], ACTS[1]], [ACTS[2], ACTS[3]]];
    cols.forEach((acts, ci) => {
      let y = 112;
      const x = 72 + ci * 420;
      acts.forEach((act) => {
        text(this, x, y, act.label, 8, '#5ce1e6');
        y += 16;
        const t = text(this, x, y, act.title, 8, '#ffe07a', { wordWrap: { width: 380 } });
        y += t.height + 8;
        act.missions.forEach((id) => {
          const m = MISSIONS[id];
          const st = this.statusOf(m);
          const title = st.show ? m.title : '? ? ?';
          text(this, x + 8, y, st.icon, 8, st.color);
          const mt = text(this, x + 30, y, `${m.number}  ${title}`, 8, st.color, { wordWrap: { width: 350 } });
          y += mt.height + 8;
        });
        y += 14;
      });
    });
    text(this, W / 2, H - 52, '+ done    > now    . coming up', 8, '#9c86b8').setOrigin(0.5);
    text(this, W / 2, H - 70, 'ESC / E  close', 8, '#c8b4f0').setOrigin(0.5);
    const kb = this.input.keyboard;
    ['keydown-ESC', 'keydown-E', 'keydown-ENTER', 'keydown-J'].forEach((ev) => kb.on(ev, () => this.close()));
  }

  statusOf(m) {
    const st = GameState.state.mission;
    if (MissionManager.isCompleted(m.id)) return { icon: '+', color: '#7cf2a5', show: true };
    if (st.active && st.id === m.id) return { icon: '>', color: '#fff4ea', show: true };
    if (!st.active && st.id === m.id) return { icon: '.', color: '#c8b4f0', show: true };
    return { icon: '.', color: '#6a5a80', show: JOURNAL_SHOW_FUTURE };
  }

  close() {
    AudioManager.sfx('select');
    if (this.from) this.scene.resume(this.from);
    else if (this.world) this.scene.resume(this.world);
    this.scene.stop();
  }
}
