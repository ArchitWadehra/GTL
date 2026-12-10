// One shared, muted <video> element for the credits clips.
// Some browsers (Safari above all, or any phone in battery-saver mode) only let a video
// start by itself if that same video element was first started by a click or key press.
// So the element is "unlocked" on the very first click / key / tap anywhere in the game,
// and every clip then plays through it by swapping its source.
class ClipPlayerClass {
  constructor() {
    this.el = null;
    this.unlocked = false;
    this.firstSrc = '';
  }

  get element() {
    if (!this.el) {
      const v = document.createElement('video');
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.loop = true;
      v.preload = 'auto';
      this.el = v;
    }
    return this.el;
  }

  // listen for the first user gesture; firstSrc = any clip, used only to unlock the element
  install(firstSrc) {
    this.firstSrc = firstSrc;
    const unlock = () => {
      if (this.unlocked || !this.firstSrc) return;
      const v = this.element;
      if (!v.src) v.src = this.firstSrc;
      const p = v.play();
      if (p && p.then) {
        p.then(() => {
          this.unlocked = true;
          if (!this.active) v.pause();
        }).catch(() => {});
      }
    };
    ['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => window.addEventListener(ev, unlock, true));
    this.unlockNow = unlock;
  }

  // start a clip (looping); onFail runs if it cannot be loaded
  play(src, onFail) {
    const v = this.element;
    this.active = true;
    v.onerror = () => onFail && onFail();
    if (!v.src.endsWith(src)) v.src = src;
    v.currentTime = 0;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }

  stop() {
    this.active = false;
    if (this.el) {
      this.el.onerror = null;
      this.el.pause();
    }
  }

  // a fresh frame is ready to draw
  get ready() {
    return !!this.el && this.el.readyState >= 2 && !this.el.paused;
  }
}

const ClipPlayer = new ClipPlayerClass();
export default ClipPlayer;
