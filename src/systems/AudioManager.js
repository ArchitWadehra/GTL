import GameState from './GameState.js';
import { MUSIC } from '../data/music.js';

// All sound is synthesised with the Web Audio API: no audio files, no licences.
const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

class AudioManagerClass {
  constructor() {
    this.ctx = null;
    this.track = null;
    this.trackId = null;
    this.timer = null;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.connect(this.ctx.destination);
    this.musicBus = this.ctx.createGain();
    this.musicBus.connect(this.master);
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.connect(this.master);
    this.applyVolumes();
    // noise buffer reused for drums and doors
    const len = this.ctx.sampleRate;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const unlock = () => this.ctx && this.ctx.state === 'suspended' && this.ctx.resume();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
  }

  applyVolumes() {
    if (!this.ctx) return;
    const s = GameState.settings;
    this.master.gain.value = s.muted ? 0 : 1;
    this.musicBus.gain.value = s.musicVolume;
    this.sfxBus.gain.value = s.sfxVolume;
  }

  toggleMute() {
    GameState.settings.muted = !GameState.settings.muted;
    GameState.saveSettings();
    this.applyVolumes();
    return GameState.settings.muted;
  }

  // ---------- low level voices ----------
  tone(freq, start, dur, { wave = 'square', vol = 0.1, bus, attack = 0.005, release = 0.05, slideTo = null, filter = null } = {}) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(vol, start + attack);
    g.gain.setValueAtTime(vol, Math.max(start + attack, start + dur - release));
    g.gain.linearRampToValueAtTime(0, start + dur);
    let node = osc;
    if (filter) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = filter;
      osc.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(bus || this.sfxBus);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  noiseHit(start, dur, { vol = 0.1, bus, freq = 2000, type = 'highpass' } = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    src.connect(f);
    f.connect(g);
    g.connect(bus || this.sfxBus);
    src.start(start, Math.random() * 0.5);
    src.stop(start + dur + 0.02);
  }

  // ---------- sound effects ----------
  sfx(name) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.005;
    switch (name) {
      case 'blip':
        this.tone(620 + Math.random() * 120, t, 0.035, { wave: 'square', vol: 0.04 });
        break;
      case 'blipGirl':
        this.tone(900 + Math.random() * 160, t, 0.035, { wave: 'square', vol: 0.035 });
        break;
      case 'blipLow':
        this.tone(330 + Math.random() * 60, t, 0.04, { wave: 'square', vol: 0.04 });
        break;
      case 'select':
        this.tone(660, t, 0.05, { vol: 0.06 });
        break;
      case 'confirm':
        this.tone(660, t, 0.06, { vol: 0.06 });
        this.tone(990, t + 0.06, 0.08, { vol: 0.06 });
        break;
      case 'door':
        this.noiseHit(t, 0.18, { vol: 0.25, freq: 600, type: 'lowpass' });
        this.tone(140, t, 0.12, { wave: 'triangle', vol: 0.2, slideTo: 70 });
        break;
      case 'pickup':
        [72, 76, 79, 84].forEach((n, i) => this.tone(midiToHz(n), t + i * 0.06, 0.12, { vol: 0.07 }));
        break;
      case 'buzz':
        for (let i = 0; i < 2; i++) this.tone(110, t + i * 0.22, 0.16, { wave: 'sawtooth', vol: 0.08, filter: 400 });
        break;
      case 'notify':
        this.tone(midiToHz(84), t, 0.1, { wave: 'sine', vol: 0.12 });
        this.tone(midiToHz(88), t + 0.1, 0.18, { wave: 'sine', vol: 0.12 });
        break;
      case 'objective':
        [76, 81, 88].forEach((n, i) => this.tone(midiToHz(n), t + i * 0.08, 0.16, { wave: 'triangle', vol: 0.09 }));
        break;
      case 'fanfare': {
        const seq = [67, 72, 76, 79, 76, 79, 84];
        const len = [0.12, 0.12, 0.12, 0.24, 0.12, 0.12, 0.6];
        let at = t;
        seq.forEach((n, i) => {
          this.tone(midiToHz(n), at, len[i], { vol: 0.08 });
          this.tone(midiToHz(n - 12), at, len[i], { wave: 'triangle', vol: 0.08 });
          at += len[i];
        });
        break;
      }
      case 'xp':
        this.tone(1200 + Math.random() * 200, t, 0.03, { wave: 'square', vol: 0.03 });
        break;
      case 'honk':
        this.tone(330, t, 0.18, { wave: 'square', vol: 0.06 });
        this.tone(415, t, 0.18, { wave: 'square', vol: 0.05 });
        break;
      case 'meow':
        this.tone(700, t, 0.3, { wave: 'sine', vol: 0.08, slideTo: 450 });
        break;
      case 'woof':
        this.tone(220, t, 0.09, { wave: 'square', vol: 0.07, slideTo: 160 });
        this.tone(240, t + 0.16, 0.09, { wave: 'square', vol: 0.07, slideTo: 170 });
        break;
      case 'yip':
        this.tone(900, t, 0.06, { wave: 'square', vol: 0.05, slideTo: 1200 });
        this.tone(950, t + 0.12, 0.06, { wave: 'square', vol: 0.05, slideTo: 1250 });
        break;
      case 'coo':
        this.tone(380, t, 0.22, { wave: 'sine', vol: 0.07, slideTo: 330 });
        this.tone(400, t + 0.26, 0.2, { wave: 'sine', vol: 0.06, slideTo: 340 });
        break;
      case 'quack':
        this.tone(300, t, 0.12, { wave: 'sawtooth', vol: 0.05, filter: 900, slideTo: 240 });
        break;
      case 'locked':
        this.tone(160, t, 0.08, { wave: 'square', vol: 0.06 });
        this.tone(120, t + 0.09, 0.12, { wave: 'square', vol: 0.06 });
        break;
      case 'step':
        this.noiseHit(t, 0.03, { vol: 0.025, freq: 1500, type: 'bandpass' });
        break;
      case 'firework':
        this.noiseHit(t, 0.5, { vol: 0.12, freq: 400, type: 'lowpass' });
        this.noiseHit(t + 0.05, 0.6, { vol: 0.04, freq: 3000 });
        break;
      case 'kiss':
        this.tone(1200, t, 0.06, { wave: 'sine', vol: 0.05, slideTo: 1800 });
        break;
      case 'heart':
        this.tone(midiToHz(84), t, 0.08, { wave: 'sine', vol: 0.06 });
        this.tone(midiToHz(91), t + 0.07, 0.12, { wave: 'sine', vol: 0.06 });
        break;
      default:
        break;
    }
  }

  // ---------- music sequencer ----------
  playMusic(id, { restart = false } = {}) {
    if (!this.ctx || (this.trackId === id && !restart)) return;
    this.stopMusic();
    const track = MUSIC[id];
    if (!track) return;
    this.trackId = id;
    this.track = track;
    this.step = 0; // eighth-note counter
    this.nextTime = this.ctx.currentTime + 0.15;
    this.trackStart = this.nextTime;
    this.trackGain = this.ctx.createGain();
    this.trackGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.trackGain.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 1.2);
    this.trackGain.connect(this.musicBus);
    this.timer = setInterval(() => this.schedule(), 40);
  }

  // Plays your own audio file (e.g. public/songs/song1.mp3), on a loop unless loop: false.
  // If the file is missing, plays the built-in track `fallback` instead.
  playFile(src, fallback, { loop = true, restart = false } = {}) {
    if (!this.ctx) return;
    if (this.trackId === `file:${src}` && !restart) return;
    this.stopMusic();
    const el = new Audio(src);
    el.loop = loop;
    const node = this.ctx.createMediaElementSource(el);
    node.connect(this.musicBus);
    this.file = { el, node };
    this.trackId = `file:${src}`;
    const fail = () => {
      if (!this.file || this.file.el !== el) return;
      this.stopMusic();
      if (fallback) this.playMusic(fallback);
    };
    el.addEventListener('error', fail);
    el.play().catch(fail);
  }

  // The song file that is playing right now (or null): for the seek bar and rhythm games
  get fileEl() {
    return this.file ? this.file.el : null;
  }

  // Seconds into the playing song file, or null if no file is actually playing
  fileTime() {
    const el = this.fileEl;
    return el && !el.paused && el.readyState >= 2 ? el.currentTime : null;
  }

  seekFile(seconds) {
    const el = this.fileEl;
    if (!el || !isFinite(el.duration)) return;
    el.currentTime = Math.max(0, Math.min(el.duration - 0.25, seconds));
  }

  // Seconds since the current track's first beat (used by rhythm games).
  // Returns null when audio isn't running, so callers can use their own clock.
  songTime() {
    if (!this.ctx || !this.track || this.ctx.state !== 'running') return null;
    return this.ctx.currentTime - this.trackStart;
  }

  stopMusic() {
    if (this.file) {
      this.file.el.pause();
      this.file.node.disconnect();
      this.file = null;
    }
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.trackGain && this.ctx) {
      const g = this.trackGain;
      g.gain.cancelScheduledValues(this.ctx.currentTime);
      g.gain.setValueAtTime(g.gain.value, this.ctx.currentTime);
      g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.4);
      setTimeout(() => g.disconnect(), 600);
    }
    this.trackGain = null;
    this.trackId = null;
  }

  schedule() {
    const ctx = this.ctx;
    const tr = this.track;
    if (!tr || !this.trackGain) return;
    const eighth = 60 / tr.bpm / 2;
    while (this.nextTime < ctx.currentTime + 0.25) {
      this.playStep(this.step, this.nextTime, eighth);
      this.step++;
      this.nextTime += eighth;
    }
  }

  playStep(step, time, eighth) {
    const tr = this.track;
    const bus = this.trackGain;
    const bar = Math.floor(step / 8) % tr.chords.length;
    const inBar = step % 8;
    const chord = tr.chords[bar];

    if (inBar === 0 && tr.pad) {
      chord.forEach((n) =>
        this.tone(midiToHz(n), time, eighth * 8, { wave: tr.padWave || 'sawtooth', vol: tr.pad / 2, bus, attack: tr.padAttack || 0.4, release: 0.6, filter: tr.padFilter || 900 }),
      );
    }
    if (tr.bass && tr.bass.pattern[inBar]) {
      this.tone(midiToHz(chord[0] - 24), time, eighth * 0.9, { wave: 'triangle', vol: tr.bass.volume * 2, bus, filter: 600 });
    }
    if (tr.arp) {
      const per = tr.arp.steps / 8; // arp notes per eighth
      for (let k = 0; k < per; k++) {
        const idx = Math.floor(inBar * per + k);
        const n = chord[tr.arp.pattern[idx % tr.arp.pattern.length] % chord.length] + 12;
        this.tone(midiToHz(n), time + (k * eighth) / per, (eighth / per) * 0.8, { wave: tr.arp.wave, vol: tr.arp.volume, bus });
      }
    }
    if (tr.lead) {
      const n = tr.lead.notes[bar][inBar];
      if (n) this.tone(midiToHz(n), time, eighth * (tr.lead.length || 1.6), { wave: tr.lead.wave || 'square', vol: tr.lead.volume, bus, filter: tr.lead.filter || 2400, attack: tr.lead.attack, release: tr.lead.release || 0.1 });
    }
    if (tr.drums) {
      const v = tr.drums.volume;
      if (tr.drums.kick[inBar]) this.tone(120, time, 0.15, { wave: 'sine', vol: 0.25 * v, bus, slideTo: 40 });
      if (tr.drums.snare[inBar]) this.noiseHit(time, 0.12, { vol: 0.12 * v, bus, freq: 1800 });
      if (tr.drums.hat[inBar]) this.noiseHit(time, 0.03, { vol: 0.05 * v, bus, freq: 7000 });
    }
  }
}

const AudioManager = new AudioManagerClass();
export default AudioManager;
