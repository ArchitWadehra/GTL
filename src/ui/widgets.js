import { FONT } from '../config.js';

// Pixel-style panel with notched corners and a neon border.
export function drawPanel(g, x, y, w, h, opts = {}) {
  const { fill = 0x1b1030, alpha = 0.92, border = 0xff7eb6, inner = 0x4a2d6a, shadow = true } = opts;
  if (shadow) {
    g.fillStyle(0x000000, 0.35);
    g.fillRect(x + 4, y + 4 + 2, w - 4, h - 2);
  }
  g.fillStyle(fill, alpha);
  g.fillRect(x + 4, y, w - 8, h);
  g.fillRect(x, y + 4, w, h - 8);
  g.fillRect(x + 2, y + 2, w - 4, h - 4);
  g.fillStyle(border, 1);
  g.fillRect(x + 4, y, w - 8, 2);
  g.fillRect(x + 4, y + h - 2, w - 8, 2);
  g.fillRect(x, y + 4, 2, h - 8);
  g.fillRect(x + w - 2, y + 4, 2, h - 8);
  g.fillRect(x + 2, y + 2, 2, 2);
  g.fillRect(x + w - 4, y + 2, 2, 2);
  g.fillRect(x + 2, y + h - 4, 2, 2);
  g.fillRect(x + w - 4, y + h - 4, 2, 2);
  if (inner !== null) {
    g.fillStyle(inner, 1);
    g.fillRect(x + 6, y + 4, w - 12, 2);
  }
  return g;
}

export function text(scene, x, y, str, size = 16, color = '#fff4ea', extra = {}) {
  return scene.add.text(x, y, str, {
    fontFamily: FONT,
    fontSize: `${size}px`,
    color,
    lineSpacing: Math.round(size * 0.6),
    ...extra,
  });
}

// Shrink a text until it fits `maxW` pixels wide (so nothing spills out of its box).
export function fitText(t, maxW, sizes = [16, 12, 10, 8, 7, 6]) {
  const start = parseInt(t.style.fontSize, 10) || 16;
  for (const sz of sizes) {
    if (sz > start) continue;
    t.setFontSize(sz);
    t.setLineSpacing(Math.round(sz * 0.6));
    if (t.width <= maxW) break;
  }
  return t;
}

// A clickable / keyboard-selectable menu button.
export function makeButton(scene, x, y, label, onClick, { width = 280, size = 16 } = {}) {
  const c = scene.add.container(x, y);
  const g = scene.add.graphics();
  const t = text(scene, 0, 0, label, size, '#fff4ea').setOrigin(0.5);
  c.add([g, t]);
  c.setSize(width, size + 24);
  c.label = t;
  c.enabled = true;
  c.selected = false;
  const redraw = () => {
    g.clear();
    const w = width;
    const h = size + 24;
    if (!c.enabled) {
      drawPanel(g, -w / 2, -h / 2, w, h, { fill: 0x1b1030, border: 0x4a3a60, inner: null, alpha: 0.7 });
      t.setColor('#6a5a80');
    } else if (c.selected) {
      drawPanel(g, -w / 2, -h / 2, w, h, { fill: 0xff3d8b, border: 0xffe07a, inner: 0xff7eb6 });
      t.setColor('#ffffff');
    } else {
      drawPanel(g, -w / 2, -h / 2, w, h, { fill: 0x1b1030, border: 0xff7eb6 });
      t.setColor('#fff4ea');
    }
  };
  c.setSelected = (v) => {
    c.selected = v;
    redraw();
  };
  c.setEnabled = (v) => {
    c.enabled = v;
    redraw();
  };
  c.setInteractive({ useHandCursor: true });
  c.on('pointerdown', () => c.enabled && onClick());
  c.activate = () => c.enabled && onClick();
  redraw();
  return c;
}

// Keyboard + mouse navigation for a vertical list of buttons.
export function menuNavigation(scene, buttons, { onMove } = {}) {
  let index = buttons.findIndex((b) => b.enabled);
  const select = (i) => {
    index = i;
    buttons.forEach((b, j) => b.setSelected(j === index));
  };
  select(Math.max(0, index));
  const move = (d) => {
    let i = index;
    for (let k = 0; k < buttons.length; k++) {
      i = (i + d + buttons.length) % buttons.length;
      if (buttons[i].enabled) break;
    }
    if (i !== index) {
      select(i);
      onMove && onMove();
    }
  };
  buttons.forEach((b, i) =>
    b.on('pointerover', () => {
      if (b.enabled && i !== index) {
        select(i);
        onMove && onMove();
      }
    }),
  );
  const kb = scene.input.keyboard;
  const handlers = {
    'keydown-UP': () => move(-1),
    'keydown-W': () => move(-1),
    'keydown-DOWN': () => move(1),
    'keydown-S': () => move(1),
    'keydown-ENTER': () => buttons[index].activate(),
    'keydown-SPACE': () => buttons[index].activate(),
    'keydown-E': () => buttons[index].activate(),
  };
  Object.entries(handlers).forEach(([ev, fn]) => kb.on(ev, fn));
  return {
    refresh: () => select(buttons[index].enabled ? index : buttons.findIndex((b) => b.enabled)),
    destroy: () => Object.entries(handlers).forEach(([ev, fn]) => kb.off(ev, fn)),
  };
}

// Replace {gf} / {player} / {romcom} placeholders with names from the data files
import { CHARACTERS } from '../data/characters.js';
import { ROMCOM } from '../data/food.js';
export function fillNames(str) {
  return str
    .replace(/\{gf\}/g, CHARACTERS.girlfriend.name)
    .replace(/\{player\}/g, CHARACTERS.jash.name)
    .replace(/\{romcom\}/g, ROMCOM.title);
}
