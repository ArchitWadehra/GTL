// ============================================================
//  MISSION 004: TILL 7 AM
//  City: 7 glowing cassettes (songs) hidden on Ocean Drive.
//  All found -> the playlist pop-up (put them in order).
//  Home: talk to Ishi -> off to the beach at night (BeachNightScene).
//  The songs and Ishi's comments live in src/data/playlist.js.
// ============================================================
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { DIALOGUE } from '../data/dialogue.js';
import { SONGS } from '../data/playlist.js';
import { TILE } from '../config.js';
import { live } from './index.js';

export const songFound = (s) => GameState.getFlag(`m4_${s.id}`);

export default {
  id: 'm004',
  setupScene(scene) {
    if (!live('m004') || scene.__m004) return;
    scene.__m004 = true;
    const key = scene.scene.key;
    if (key === 'City') setupCassettes(scene);
    if (key === 'Apartment') setupHome(scene);
    // came back to the game with the playlist still to make
    if (MissionManager.isObjective('mix')) scene.time.delayedCall(900, () => openPlaylist(scene));
  },
};

function setupCassettes(scene) {
  SONGS.forEach((s) => {
    if (songFound(s)) return;
    const x = s.x * TILE;
    const y = s.y * TILE;
    const img = scene.add.image(x, y, 'cassette').setOrigin(0.5, 1).setDepth(y);
    const glow = scene.addGlow(x, y - 5, 0xff7eb6, 0.6, 0.6);
    scene.tweens.add({ targets: img, y: y - 3, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    const on = () => MissionManager.isObjective('songs');
    const refresh = () => {
      if (!img.active) return;
      img.setVisible(on());
      glow.setVisible(on());
    };
    refresh();
    scene.time.addEvent({ delay: 500, loop: true, callback: refresh });
    scene.addInteractable({
      x,
      y: y + 6,
      priority: 1,
      label: 'Pick up the cassette',
      enabled: () => img.active && on(),
      action: () => {
        img.destroy();
        glow.destroy();
        GameState.setFlag(`m4_${s.id}`, true);
        AudioManager.sfx('pickup');
        EventBus.emit('ui:toast', `FOUND: ${s.title.toUpperCase()}`, 'cassette');
        EventBus.emit('item:collect', s.id, { tag: 'song' });
        const all = SONGS.every(songFound);
        scene.time.delayedCall(500, () =>
          scene.say([{ speaker: 'thought', text: s.found }], {
            onEnd: () => {
              if (all) scene.say('m004_all_found', { onEnd: () => openPlaylist(scene) });
            },
          }),
        );
      },
    });
  });
}

function openPlaylist(scene, tries = 20) {
  if (!MissionManager.isObjective('mix') || !scene.sys.isActive()) return;
  if (scene.scene.isPaused() || scene.ui.isBusy() || scene.transitioning) {
    // a conversation is just closing: try again in a moment
    if (tries > 0) scene.time.delayedCall(250, () => openPlaylist(scene, tries - 1));
    return;
  }
  scene.openPopup('Playlist', {
    onDone: (order) => {
      GameState.setFlag('m4_order', order);
      EventBus.emit('story:event', 'playlist_made');
      scene.time.delayedCall(400, () => scene.say('m004_made'));
    },
  });
}

function setupHome(scene) {
  scene.onTalk('girlfriend', () => {
    if (!MissionManager.isActive('m004')) return false;
    if (MissionManager.isObjective('date')) {
      scene.talkTo(scene.gf, 'm004_invite', { onEnd: () => scene.goTo('BeachNight', 'arrive') });
      return true;
    }
    const pool = DIALOGUE.m004_nag;
    const i = GameState.getFlag('m4_nag') || 0;
    GameState.setFlag('m4_nag', i + 1);
    scene.talkTo(scene.gf, pool[i % pool.length]);
    return true;
  });
}
