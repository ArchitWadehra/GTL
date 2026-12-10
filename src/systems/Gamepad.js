// ============================================================
//  CONTROLLER SUPPORT (PS5 DualSense, Xbox and other standard pads)
//
//  Every button press becomes the matching keyboard key, so every
//  screen in the game works with a controller automatically.
//
//    Left stick / D-pad   move, choose in menus      (arrow keys)
//    Cross    (X)         talk, interact, confirm    (E)
//    Circle   (O)         back, close, pause         (ESC)
//    Square               map                         (M)
//    Triangle             backpack                    (I)
//    Create (share)       scrapbook                   (B)
//    Options              pause                       (ESC)
//    R1 / R2              save / order / done         (ENTER)
//    L1                   hide / show the mission list (H)
//    L2                   undo in the playlist        (X)
// ============================================================
import EventBus from './EventBus.js';

const KEYS = {
  ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39,
  KeyE: 69, Escape: 27, KeyM: 77, KeyI: 73, KeyB: 66, Enter: 13, KeyH: 72, KeyX: 88,
};
const NAMES = { KeyE: 'e', Escape: 'Escape', KeyM: 'm', KeyI: 'i', KeyB: 'b', Enter: 'Enter', KeyH: 'h', KeyX: 'x' };

// standard mapping button index -> key code
const BUTTONS = { 0: 'KeyE', 1: 'Escape', 2: 'KeyM', 3: 'KeyI', 8: 'KeyB', 9: 'Escape', 5: 'Enter', 7: 'Enter', 4: 'KeyH', 6: 'KeyX', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' };
const DEAD = 0.45;

function send(type, code) {
  const ev = new KeyboardEvent(type, { key: NAMES[code] || code, code, bubbles: true, cancelable: true });
  Object.defineProperty(ev, 'keyCode', { get: () => KEYS[code] });
  Object.defineProperty(ev, 'which', { get: () => KEYS[code] });
  window.dispatchEvent(ev);
}

const Gamepad = {
  connected: false,
  held: {},
  start() {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
    window.addEventListener('gamepadconnected', () => {
      this.connected = true;
      EventBus.emit('gamepad:changed', true);
      EventBus.emit('ui:toast', 'CONTROLLER CONNECTED');
    });
    window.addEventListener('gamepaddisconnected', () => {
      this.connected = [...navigator.getGamepads()].some(Boolean);
      EventBus.emit('gamepad:changed', this.connected);
    });
    const loop = () => {
      this.poll();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },
  poll() {
    const pads = [...navigator.getGamepads()].filter(Boolean);
    // a controller that was plugged in before the game started shows up here
    if (pads.length && !this.connected) {
      this.connected = true;
      EventBus.emit('gamepad:changed', true);
    }
    const want = {};
    pads.forEach((p) => {
      p.buttons.forEach((b, i) => { if (BUTTONS[i] && (b.pressed || b.value > 0.5)) want[BUTTONS[i]] = true; });
      const [x = 0, y = 0] = p.axes;
      if (x < -DEAD) want.ArrowLeft = true;
      if (x > DEAD) want.ArrowRight = true;
      if (y < -DEAD) want.ArrowUp = true;
      if (y > DEAD) want.ArrowDown = true;
    });
    Object.keys(KEYS).forEach((code) => {
      if (want[code] && !this.held[code]) send('keydown', code);
      if (!want[code] && this.held[code]) send('keyup', code);
      this.held[code] = !!want[code];
    });
  },
};

export default Gamepad;
