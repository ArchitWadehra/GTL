import Phaser from 'phaser';
import { DIALOGUE } from '../data/dialogue.js';
import { CHARACTERS } from '../data/characters.js';
import { MOODS } from '../art/characters.js';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import EventBus from '../systems/EventBus.js';
import { drawPanel, text, fillNames, fitText } from './widgets.js';
import { GAME_WIDTH } from '../config.js';

const BOX = { x: 20, y: 384, w: 920, h: 140 };
const CHARS_PER_SEC = 48;

// Shows conversations from src/data/dialogue.js with a typewriter effect,
// portraits, moods and multiple-choice answers.
export default class DialogueBox {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.container = scene.add.container(0, 0).setDepth(100).setVisible(false);

    this.bg = scene.add.graphics();
    this.portraitBg = scene.add.graphics();
    this.portrait = scene.add.image(BOX.x + 72, BOX.y + 70, 'portrait_jash', 0).setScale(2);
    this.nameBg = scene.add.graphics();
    this.nameText = text(scene, 0, 0, '', 16, '#ff7eb6');
    this.body = text(scene, 0, 0, '', 16, '#fff4ea', { wordWrap: { width: 720, useAdvancedWrap: true } });
    this.arrow = text(scene, BOX.x + BOX.w - 34, BOX.y + BOX.h - 30, 'v', 16, '#ffe07a');
    this.choiceBg = scene.add.graphics();
    this.choiceTexts = [];
    this.container.add([this.bg, this.portraitBg, this.portrait, this.nameBg, this.nameText, this.body, this.arrow, this.choiceBg]);
    scene.tweens.add({ targets: this.arrow, y: '+=4', duration: 350, yoyo: true, repeat: -1 });

    const kb = scene.input.keyboard;
    const adv = () => this.onAdvance();
    ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'].forEach((ev) => kb.on(ev, adv));
    ['keydown-UP', 'keydown-W'].forEach((ev) => kb.on(ev, () => this.moveChoice(-1)));
    ['keydown-DOWN', 'keydown-S'].forEach((ev) => kb.on(ev, () => this.moveChoice(1)));
    this.hitZone = scene.add.zone(BOX.x, BOX.y, BOX.w, BOX.h).setOrigin(0).setInteractive();
    this.hitZone.on('pointerdown', adv);
    this.container.add(this.hitZone);
  }

  // conversation: a key in DIALOGUE, an array of keys, or an array of line objects
  start(conversation, { onEnd, onEvent } = {}) {
    let lines = [];
    const list = Array.isArray(conversation) ? conversation : [conversation];
    list.forEach((c) => {
      if (typeof c === 'string') lines = lines.concat(DIALOGUE[c] || [{ speaker: 'system', text: `[missing dialogue: ${c}]` }]);
      else lines.push(c);
    });
    this.lines = lines;
    this.index = 0;
    this.onEnd = onEnd;
    this.onEvent = onEvent;
    this.active = true;
    this.openedAt = this.scene.time.now;
    this.container.setVisible(true);
    this.container.setAlpha(0);
    this.scene.tweens.add({ targets: this.container, alpha: 1, duration: 120 });
    this.showLine();
  }

  showLine() {
    const line = this.lines[this.index];
    this.line = line;
    const sp = line.speaker;
    const isChar = !!CHARACTERS[sp];
    const thought = sp === 'thought';
    this.blip = isChar ? CHARACTERS[sp].blip : 'blip';

    this.bg.clear();
    drawPanel(this.bg, BOX.x, BOX.y, BOX.w, BOX.h, { border: thought ? 0x9c86b8 : 0xff7eb6 });

    this.portraitBg.clear();
    let textX = BOX.x + 28;
    if (isChar) {
      drawPanel(this.portraitBg, BOX.x + 14, BOX.y + 14, 112, 112, { fill: 0x3d1d5e, border: 0x5ce1e6, inner: null, shadow: false });
      this.portraitBg.fillStyle(0xff7eb6, 0.25);
      this.portraitBg.fillRect(BOX.x + 18, BOX.y + 80, 104, 42);
      this.portrait.setTexture(`portrait_${sp}`, Math.max(0, MOODS.indexOf(line.mood || 'neutral')));
      this.portrait.setVisible(true);
      this.portrait.setScale(2.2);
      this.scene.tweens.add({ targets: this.portrait, scale: 2, duration: 140, ease: 'Back.out' });
      textX = BOX.x + 146;
    } else {
      this.portrait.setVisible(false);
    }

    // name plate
    this.nameBg.clear();
    let name = '';
    if (line.name) name = line.name.toUpperCase();
    else if (isChar) name = CHARACTERS[sp].name.toUpperCase();
    else if (sp === 'sign') name = 'SIGN';
    else if (sp === 'system') name = 'NEW!';
    if (name) {
      const w = name.length * 16 + 28;
      drawPanel(this.nameBg, BOX.x + 14, BOX.y - 26, w, 34, { fill: 0x2a1840, border: 0x5ce1e6, inner: null });
      this.nameText.setText(name).setPosition(BOX.x + 28, BOX.y - 17).setVisible(true);
      this.nameText.setColor(sp === 'girlfriend' || sp === 'ishi_rooftop' ? '#ff7eb6' : sp === 'jash' ? '#5ce1e6' : '#ffe07a');
    } else {
      this.nameText.setVisible(false);
    }

    const color = thought ? '#c8b4f0' : sp === 'system' ? '#ffe07a' : '#fff4ea';
    this.fullText = fillNames(thought ? `(${line.text})` : line.text);
    this.body.setPosition(textX, BOX.y + 24).setColor(color);
    this.body.setWordWrapWidth(BOX.x + BOX.w - textX - 40);
    // long lines: smaller text so everything stays inside the box
    for (const sz of [16, 12, 10, 8]) {
      this.body.setFontSize(sz).setLineSpacing(Math.round(sz * 0.6));
      this.body.setText(this.fullText);
      if (this.body.height <= BOX.h - 40) break;
    }
    this.body.setText('');
    this.typed = 0;
    this.typing = true;
    this.arrow.setVisible(false);
    this.clearChoices();
    this.choiceIndex = 0;

    if (line.happy) GameState.addHappiness(line.happy);
    if (line.event) {
      EventBus.emit(line.event);
      this.onEvent && this.onEvent(line.event);
    }
  }

  update(delta) {
    if (!this.active || !this.typing) return;
    const before = Math.floor(this.typed);
    this.typed += (delta / 1000) * CHARS_PER_SEC;
    const n = Math.min(this.fullText.length, Math.floor(this.typed));
    if (n !== before) {
      this.body.setText(this.fullText.slice(0, n));
      if (n % 3 === 0 && this.fullText[n - 1] !== ' ') AudioManager.sfx(this.blip);
    }
    if (n >= this.fullText.length) this.finishTyping();
  }

  finishTyping() {
    this.typing = false;
    this.body.setText(this.fullText);
    if (this.line.choices) this.showChoices();
    else this.arrow.setVisible(true);
  }

  showChoices() {
    const choices = this.line.choices;
    const w = 420;
    const h = choices.length * 34 + 24;
    const x = GAME_WIDTH - w - 30;
    const y = BOX.y - h - 34;
    this.choiceBg.clear();
    drawPanel(this.choiceBg, x, y, w, h, { fill: 0x1b1030, border: 0xffe07a });
    this.choiceTexts = choices.map((c, i) => {
      const t = text(this.scene, x + 22, y + 16 + i * 34, '', 16, '#fff4ea');
      t.setInteractive({ useHandCursor: true });
      t.on('pointerover', () => {
        this.choiceIndex = i;
        this.renderChoices();
      });
      t.on('pointerdown', () => {
        this.choiceIndex = i;
        this.pickChoice();
      });
      this.container.add(t);
      return t;
    });
    this.renderChoices();
  }

  renderChoices() {
    this.choiceTexts.forEach((t, i) => {
      const sel = i === this.choiceIndex;
      t.setText(`${sel ? '>' : ' '} ${fillNames(this.line.choices[i].text)}`);
      fitText(t, 420 - 44, [16, 12, 10, 8]);
      t.setColor(sel ? '#ffe07a' : '#c8b4f0');
    });
  }

  clearChoices() {
    this.choiceBg.clear();
    this.choiceTexts.forEach((t) => t.destroy());
    this.choiceTexts = [];
  }

  moveChoice(d) {
    if (!this.active || this.typing || !this.line.choices) return;
    const n = this.line.choices.length;
    this.choiceIndex = (this.choiceIndex + d + n) % n;
    AudioManager.sfx('select');
    this.renderChoices();
  }

  pickChoice() {
    const choice = this.line.choices[this.choiceIndex];
    AudioManager.sfx('confirm');
    if (choice.flag) Object.entries(choice.flag).forEach(([k, v]) => GameState.setFlag(k, v));
    if (choice.happy) GameState.addHappiness(choice.happy);
    if (choice.event) {
      EventBus.emit(choice.event);
      this.onEvent && this.onEvent(choice.event);
    }
    if (choice.next) {
      this.lines = DIALOGUE[choice.next] || [];
      this.index = 0;
      if (this.lines.length) return this.showLine();
    }
    this.next();
  }

  onAdvance() {
    if (!this.active) return;
    if (this.scene.time.now - this.openedAt < 150) return; // ignore the key press that opened us
    if (this.scene.scene.isPaused()) return;
    if (this.typing) {
      this.finishTyping();
      return;
    }
    if (this.line.choices) {
      this.pickChoice();
      return;
    }
    AudioManager.sfx('select');
    this.next();
  }

  next() {
    if (this.line && this.line.next && !this.line.choices) {
      this.lines = DIALOGUE[this.line.next] || [];
      this.index = 0;
    } else {
      this.index += 1;
    }
    if (this.index >= this.lines.length) {
      this.close();
      return;
    }
    this.showLine();
  }

  close() {
    this.active = false;
    this.clearChoices();
    this.container.setVisible(false);
    this.closedAt = this.scene.time.now;
    const cb = this.onEnd;
    this.onEnd = null;
    if (cb) cb();
  }
}
