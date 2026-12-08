import EventBus from './EventBus.js';
import GameState from './GameState.js';
import AudioManager from './AudioManager.js';
import { ITEMS } from '../data/items.js';

// ============================================================
//  CUTSCENES: a list of steps played one after another.
//  The player can't move while a cutscene runs.
//
//  { say: 'dialogueId' }              conversation (or array of lines)
//  { phone: [{ from, text, urgent }] } phone notifications
//  { wait: 800 }                       pause (ms)
//  { actCard: 'act2' }                 big "ACT 2" title card
//  { memory: 'mem_m001' }              polaroid reveal
//  { montage: ['mem_a', ...] | 'all' } photo slideshow
//  { letter: 'anniversary' }           letter overlay (data/finale.js)
//  { video: 'finale/message.mp4' }     video message
//  { fadeOut: 500 } / { fadeIn: 500 }  camera fades
//  { pan: { x, y, ms } }               camera glides to a point (pixels)
//  { follow: true }                    camera follows the player again
//  { move: { npc: 'girlfriend', x, y, speed } }  walk an NPC
//  { face: { npc: 'girlfriend', dir: 'left' } } / { face: { player: 'up' } }
//  { emote: { npc: 'girlfriend', key: 'emote_heart' } }
//  { music: 'home' }  { sfx: 'heart' }
//  { flag: { name: value } }  { emit: 'story:event', id: 'x' }
//  { give: 'postbox_key' }             put an item in the backpack
//  { call: (scene, done) => {...} }    custom code; call done() when finished
// ============================================================

export function runCutscene(scene, steps, onDone) {
  const ui = scene.ui;
  ui.cutscene += 1;
  let i = 0;
  const next = () => {
    if (!scene.sys.isActive() && !scene.sys.isPaused()) return; // scene was closed
    if (i >= steps.length) {
      ui.cutscene = Math.max(0, ui.cutscene - 1);
      if (onDone) onDone();
      return;
    }
    const step = steps[i++];
    try {
      runStep(scene, step, next);
    } catch (e) {
      console.error('Cutscene step failed', step, e);
      next();
    }
  };
  next();
}

function runStep(scene, s, done) {
  const ui = scene.ui;
  const cam = scene.cameras.main;
  if (s.say) return ui.startDialogue(s.say, { onEnd: done, onEvent: s.onEvent });
  if (s.phone) return ui.showPhone(s.phone, done);
  if (s.wait) return scene.time.delayedCall(s.wait, done);
  if (s.actCard) return ui.story.actCard(s.actCard, done);
  if (s.memory) return ui.story.memoryCard(s.memory, done);
  if (s.montage) return ui.story.montage(s.montage, done);
  if (s.letter) return ui.story.letter(s.letter, done);
  if (s.video) return ui.story.video(s.video, done);
  if (s.fadeOut) {
    cam.fadeOut(s.fadeOut, 18, 11, 28);
    cam.once('camerafadeoutcomplete', () => done());
    return;
  }
  if (s.fadeIn) {
    cam.fadeIn(s.fadeIn, 18, 11, 28);
    cam.once('camerafadeincomplete', () => done());
    return;
  }
  if (s.pan) {
    cam.stopFollow();
    cam.pan(s.pan.x, s.pan.y, s.pan.ms || 1200, 'Sine.easeInOut');
    cam.once('camerapancomplete', () => done());
    return;
  }
  if (s.follow) {
    cam.startFollow(scene.player, true, 0.15, 0.15);
    return done();
  }
  if (s.move) {
    const npc = scene.findNPC(s.move.npc);
    if (!npc) return done();
    const dist = Math.hypot(s.move.x - npc.x, s.move.y - npc.y);
    const dir = Math.abs(s.move.x - npc.x) > Math.abs(s.move.y - npc.y) ? (s.move.x < npc.x ? 'left' : 'right') : s.move.y < npc.y ? 'up' : 'down';
    npc.talking = true;
    npc.facing = dir;
    npc.anims.play(`char_${npc.id}-walk-${dir}`, true);
    scene.tweens.add({
      targets: npc,
      x: s.move.x,
      y: s.move.y,
      duration: (dist / (s.move.speed || 40)) * 1000,
      onComplete: () => {
        npc.face(dir);
        npc.talking = false;
        done();
      },
    });
    return;
  }
  if (s.face) {
    if (s.face.player) scene.player.face(s.face.player);
    const npc = s.face.npc && scene.findNPC(s.face.npc);
    if (npc) npc.face(s.face.dir);
    return done();
  }
  if (s.emote) {
    const npc = scene.findNPC(s.emote.npc);
    if (npc) npc.setEmote(s.emote.key);
    return done();
  }
  if (s.music) {
    AudioManager.playMusic(s.music);
    return done();
  }
  if (s.sfx) {
    AudioManager.sfx(s.sfx);
    return done();
  }
  if (s.flag) {
    Object.entries(s.flag).forEach(([k, v]) => GameState.setFlag(k, v));
    return done();
  }
  if (s.emit) {
    EventBus.emit(s.emit, s.id, s.meta);
    return done();
  }
  if (s.give) {
    // hand Jash an item (only if he doesn't have it yet)
    if (!GameState.hasItem(s.give)) {
      GameState.addItem(s.give);
      const it = ITEMS[s.give];
      if (it) EventBus.emit('ui:toast', `GOT: ${it.name.toUpperCase()}`, it.icon);
    }
    return scene.time.delayedCall(600, done);
  }
  if (s.call) return s.call(scene, done);
  done();
}
