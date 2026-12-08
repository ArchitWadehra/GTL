import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { rankFor, RANKS } from '../data/characters.js';
import { ITEMS } from '../data/items.js';
import MissionManager from '../systems/MissionManager.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

// The big "MISSION COMPLETE" celebration with the XP reward.
export default class MissionCompleteScene extends Phaser.Scene {
  constructor() {
    super('MissionComplete');
  }

  init(data) {
    this.mission = data.mission;
    this.world = data.world;
  }

  create() {
    const cx = GAME_WIDTH / 2;
    const m = this.mission;
    const xpGain = m.reward.xp || 0;
    const xpAfter = GameState.state.xp;
    const xpBefore = xpAfter - xpGain;
    this.canClose = false;

    const dim = this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x120b1c, 0).setOrigin(0);
    this.tweens.add({ targets: dim, fillAlpha: 0.78, duration: 400 });

    const band = this.add.graphics();
    band.fillStyle(0x2a1040, 0.95);
    band.fillRect(0, 120, GAME_WIDTH, 300);
    band.fillStyle(0xff3d8b, 1);
    band.fillRect(0, 120, GAME_WIDTH, 4);
    band.fillRect(0, 416, GAME_WIDTH, 4);
    band.fillStyle(0x5ce1e6, 1);
    band.fillRect(0, 126, GAME_WIDTH, 2);
    band.fillRect(0, 412, GAME_WIDTH, 2);
    band.setScale(1, 0);
    band.y = 270;
    this.tweens.add({ targets: band, scaleY: 1, y: 0, duration: 350, ease: 'Back.out' });

    AudioManager.sfx('fanfare');

    const title = text(this, cx, 172, 'MISSION COMPLETE', 48, '#ffe07a').setOrigin(0.5);
    title.setStroke('#ff3d8b', 10).setShadow(6, 6, '#1a1020', 0, true, true).setScale(0);
    this.tweens.add({ targets: title, scale: 1, duration: 500, delay: 250, ease: 'Back.out' });

    const name = text(this, cx, 226, m.title, 24, '#fff4ea').setOrigin(0.5).setAlpha(0);
    this.tweens.add({ targets: name, alpha: 1, delay: 700, duration: 300 });

    const xpText = text(this, cx, 280, 'RELATIONSHIP XP +0', 24, '#5ce1e6').setOrigin(0.5).setAlpha(0);
    xpText.setStroke('#1a1020', 6);

    // heart meter: fills from the rank you had towards the next one
    const base = rankFor(xpBefore);
    const goal = RANKS.find((r) => r.xp > xpBefore) || RANKS[RANKS.length - 1];
    const span = Math.max(1, goal.xp - base.xp);
    const cur = rankFor(xpAfter);
    const rankedUp = cur.xp > base.xp;
    const hearts = [];
    for (let i = 0; i < 10; i++) {
      hearts.push(this.add.image(cx - 180 + i * 40, 330, 'heart_empty').setScale(4).setAlpha(0));
    }
    const rankText = text(this, cx, 372, '', 16, '#ff7eb6').setOrigin(0.5).setAlpha(0);

    this.time.delayedCall(1000, () => {
      xpText.setAlpha(1);
      hearts.forEach((h) => h.setAlpha(1));
      const counter = { v: 0 };
      this.tweens.add({
        targets: counter,
        v: xpGain,
        duration: 1200,
        ease: 'Quad.out',
        onUpdate: () => {
          const v = Math.round(counter.v);
          if (v !== this.lastV) {
            this.lastV = v;
            if (v % 4 === 0) AudioManager.sfx('xp');
            xpText.setText(`RELATIONSHIP XP +${v}`);
            const total = xpBefore + v;
            const filled = Math.max(0, Math.min(10, Math.floor(((total - base.xp) / span) * 10)));
            hearts.forEach((h, i) => h.setTexture(i < filled ? 'heart_big' : 'heart_empty'));
          }
        },
        onComplete: () => {
          // full meter after a rank-up reads better: show rank text
          hearts.forEach((h, i) => this.tweens.add({ targets: h, scale: 5, duration: 120, yoyo: true, delay: i * 50 }));
          rankText.setText(`${rankedUp ? 'RANK UP! ' : 'RANK: '}${cur.title.toUpperCase()}`);
          this.tweens.add({ targets: rankText, alpha: 1, duration: 300 });
          AudioManager.sfx('heart');
          this.burst();
          const memCount = (MissionManager.newMemories || []).length;
          if (memCount) {
            const mt = text(this, cx, 424, `+${memCount} NEW MEMORY FOR THE SCRAPBOOK`, 8, '#ff7eb6').setOrigin(0.5);
            mt.setAlpha(0);
            this.tweens.add({ targets: mt, alpha: 1, duration: 300, delay: 200 });
          }
          if (m.reward.item && ITEMS[m.reward.item]) {
            const it = text(this, cx, 400, `REWARD: ${ITEMS[m.reward.item].name.toUpperCase()}`, 8, '#ffe07a').setOrigin(0.5);
            it.setAlpha(0);
            this.tweens.add({ targets: it, alpha: 1, duration: 300 });
          }
          this.time.delayedCall(600, () => {
            this.canClose = true;
            const hint = text(this, cx, 470, '[E] CONTINUE', 16, '#fff4ea').setOrigin(0.5);
            this.tweens.add({ targets: hint, alpha: 0.3, duration: 500, yoyo: true, repeat: -1 });
            const nextM = MissionManager.upcoming;
            const nextLine = !nextM || MissionManager.isCompleted(nextM.id)
              ? 'THE END... FOR NOW'
              : `NEXT: MISSION ${nextM.number} ${nextM.status === 'ready' ? '' : '(COMING SOON)'}`;
            const teaser = text(this, cx, 506, nextLine, 8, '#9c86b8').setOrigin(0.5);
            teaser.setAlpha(0.8);
          });
        },
      });
    });

    const close = () => this.close();
    ['keydown-E', 'keydown-SPACE', 'keydown-ENTER', 'keydown-ESC'].forEach((ev) => this.input.keyboard.on(ev, close));
    this.input.on('pointerdown', close);
  }

  burst() {
    const colors = [0xff3d8b, 0xffe07a, 0x5ce1e6, 0xff7eb6, 0x7cf2a5];
    for (let i = 0; i < 40; i++) {
      const isHeart = i % 3 === 0;
      const p = this.add.image(GAME_WIDTH / 2, 280, isHeart ? 'heart' : 'pixel').setScale(isHeart ? 3 : 4);
      if (!isHeart) p.setTint(colors[i % colors.length]);
      const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const dist = Phaser.Math.Between(150, 420);
      this.tweens.add({
        targets: p,
        x: p.x + Math.cos(ang) * dist,
        y: p.y + Math.sin(ang) * dist * 0.6 + 80,
        angle: Phaser.Math.Between(-180, 180),
        alpha: 0,
        duration: Phaser.Math.Between(900, 1600),
        ease: 'Quad.out',
        onComplete: () => p.destroy(),
      });
    }
  }

  close() {
    if (!this.canClose) return;
    this.canClose = false;
    AudioManager.sfx('confirm');
    this.cameras.main.fadeOut(250, 18, 11, 28);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      const ui = this.scene.get('UI');
      this.scene.stop();
      ui.completeClosed();
    });
  }
}
