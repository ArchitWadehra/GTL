import Phaser from 'phaser';
import Player from '../entities/Player.js';
import NPC from '../entities/NPC.js';
import EventBus from '../systems/EventBus.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import AudioManager from '../systems/AudioManager.js';
import StoryDirector from '../systems/StoryDirector.js';
import { setupMissionScripts } from '../missions/index.js';
import { ITEMS } from '../data/items.js';
import { refreshCustomBouquet } from '../art/bouquet.js';
import { WORLD_ZOOM, INTERACT_RANGE, TILE, DEV_MENU } from '../config.js';
import { fillNames } from '../ui/widgets.js';

// Shared behaviour for every explorable location (city, apartment, shop...).
// Sub-classes build their map in buildWorld() and can override hooks.
// soft shadows drawn under these props (value = shadow size)
const TREE_SHADOWS = { palm: 0.9, blossom_tree: 1.1, leafy_tree: 1, potted_palm: 0.4, flower_bed: 0.9, hedge: 0.7 };

export default class BaseWorldScene extends Phaser.Scene {
  constructor(key, { music = 'city', locationName = '', units = 'px' } = {}) {
    super(key);
    this.music = music;
    this.locationName = locationName;
    this.units = units; // 'tiles' if mission markers are given in tiles
  }

  init(data) {
    this.entryData = data || {};
  }

  create() {
    this.interactables = [];
    this.npcs = [];
    this.zones = [];
    this.exits = [];
    this.dropZones = [];
    this.talkHooks = {};
    // a scene object is reused every visit: forget last visit's mission setup
    Object.keys(this).filter((k) => /^__m\d/.test(k)).forEach((k) => delete this[k]);
    this.moodOverride = null;
    this.people = {};
    this.transitioning = false;
    this.blockers = this.physics.add.staticGroup();

    if (GameState.getFlag('customBouquet')) refreshCustomBouquet(this, GameState.getFlag('customBouquet'));
    this.buildWorld(); // implemented by each location
    this.createPlayer();
    setupMissionScripts(this); // per-mission extras (src/missions/)
    this.refreshCarry();

    const cam = this.cameras.main;
    cam.setZoom(WORLD_ZOOM);
    cam.setBounds(0, 0, this.worldW, this.worldH);
    this.physics.world.setBounds(0, 0, this.worldW, this.worldH);
    cam.startFollow(this.player, true, 0.15, 0.15);
    cam.setRoundPixels(true);
    cam.fadeIn(350, 18, 11, 28);

    this.blockCollider = this.physics.add.collider(this.player, this.blockers);
    this.npcs.forEach((n) => this.physics.add.collider(this.player, n));

    // objective marker (pink bouncing arrow)
    this.marker = this.add.image(0, 0, 'marker').setOrigin(0.5, 1).setDepth(5000).setVisible(false);
    this.markerTween = this.tweens.add({ targets: this.marker, scale: 1.15, duration: 400, yoyo: true, repeat: -1 });

    this.buildAmbience();

    // input
    const kb = this.input.keyboard;
    this.keyE = kb.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.keySpace = kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.keyEnter = kb.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
    kb.on('keydown-ESC', () => this.openOverlay('Pause'));
    kb.on('keydown-P', () => this.openOverlay('Pause'));
    kb.on('keydown-I', () => this.openOverlay('Inventory'));
    kb.on('keydown-TAB', (e) => {
      if (e && e.preventDefault) e.preventDefault();
      this.openOverlay('Inventory');
    });
    if (DEV_MENU) {
      kb.on('keydown-F2', (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.openOverlay('Dev');
      });
    }
    kb.on('keydown-M', () => this.openOverlay('Map'));
    kb.on('keydown-B', () => {
      if (MissionManager.isReached('m007')) this.openOverlay('Scrapbook');
      else EventBus.emit('ui:toast', 'NO TRIPS YET', 'heart');
    });
    kb.on('keydown-N', () => {
      const muted = AudioManager.toggleMute();
      if (this.ui && this.ui.ready) EventBus.emit('ui:toast', muted ? 'SOUND OFF' : 'SOUND ON');
    });

    // UI overlay
    if (!this.scene.isActive('UI')) this.scene.launch('UI');
    this.scene.bringToTop('UI');
    this.ui = this.scene.get('UI');
    this.whenUIReady(() => {
      this.ui.setWorld(this.scene.key);
      this.ui.hidePrompt();
      if (this.locationName) this.ui.showLocation(this.locationName);
      EventBus.emit('scene:enter', this.scene.key);
      this.onEnter(this.entryData);
      StoryDirector.sceneReady(this);
    });
    // a cutscene interrupted by leaving the scene must not freeze the next one
    this.events.once('shutdown', () => {
      if (this.ui) this.ui.cutscene = 0;
    });

    // keep track of where we are for "Continue"
    GameState.state.location = { scene: this.scene.key, spawn: this.entryData.spawn || null, x: null, y: null };
    GameState.save();

    const onCompleteClosed = () => this.onMissionCompleteClosed();
    EventBus.on('mission:completeClosed', onCompleteClosed);
    this.events.once('shutdown', () => EventBus.off('mission:completeClosed', onCompleteClosed));

    AudioManager.playMusic(this.music);
    window.__GTL.scene = this; // debug handle
  }

  whenUIReady(fn) {
    if (this.ui.ready && this.ui.sys.isActive()) fn();
    else this.ui.events.once('ready', fn);
  }

  // ---------------------------------------------------------------- hooks
  buildWorld() {}
  onEnter() {}
  onMissionCompleteClosed() {}
  updateWorld() {}

  // ---------------------------------------------------------------- builders
  createPlayer() {
    const d = this.entryData;
    let pos;
    if (d.x != null && d.y != null) pos = { x: d.x, y: d.y, facing: d.facing || 'down' };
    else pos = this.spawnPoint(d.spawn) || this.spawnPoint('default');
    this.player = new Player(this, pos.x, pos.y, pos.facing);
    this.player.isPlayer = true;
  }

  spawnPoint(name) {
    const s = this.spawns && (this.spawns[name] || this.spawns[Object.keys(this.spawns)[0]]);
    if (!s) return { x: this.worldW / 2, y: this.worldH / 2, facing: 'down' };
    const k = this.units === 'tiles' ? TILE : 1;
    return { x: s.x * k, y: s.y * k, facing: s.facing || 'down' };
  }

  addBlocker(x, y, w, h) {
    const z = this.add.zone(x + w / 2, y + h / 2, w, h);
    this.physics.add.existing(z, true);
    this.blockers.add(z);
    return z;
  }

  // Adds a decoration. x/y = feet position in pixels.
  addProp(p) {
    if (TREE_SHADOWS[p.type]) this.add.image(p.x, p.y, 'tree_shadow').setOrigin(0.5, 0.6).setScale(TREE_SHADOWS[p.type]).setDepth(-5);
    if (p.type === 'blossom_tree') this.add.image(p.x, p.y + 2, 'petals').setOrigin(0.5, 0.5).setDepth(-6);
    const img = this.add.image(p.x, p.y, p.type).setOrigin(0.5, 1);
    if (p.floor) img.setDepth(-10);
    else if (p.wall) img.setDepth(1);
    else img.setDepth(p.depth != null ? p.y + p.depth : p.y);
    if (p.collide) {
      const [w, h] = p.collide;
      this.addBlocker(p.x - w / 2, p.y - h, w, h);
    }
    if (p.talk) {
      this.addInteractable({ x: p.x, y: p.y + 4, label: p.label || 'Look', action: () => this.say(p.talk) });
    }
    return img;
  }

  addInteractable(opts) {
    const it = { range: INTERACT_RANGE, enabled: () => true, ...opts };
    this.interactables.push(it);
    return it;
  }

  addNPC(cfg) {
    const npc = new NPC(this, cfg);
    this.npcs.push(npc);
    if (this.player) this.physics.add.collider(this.player, npc);
    return npc;
  }

  // Walking into this rectangle takes you somewhere else.
  addExit(rect) {
    this.exits.push(rect);
  }

  addZone(z) {
    this.zones.push({ ...z, inside: false });
  }

  findNPC(id) {
    return this.npcs.find((n) => n.id === id) || null;
  }

  // ---------------------------------------------------------------- carrying
  // Something Jash can pick up and carry (one at a time), e.g. laundry.
  // opts: { id, item, x, y, label, texture } (item = id in data/items.js)
  // when: optional function, the item can only be picked up while it returns true
  addCarryable(opts) {
    const id = opts.id;
    if (GameState.getFlag(`delivered_${id}`)) return null;
    const when = opts.when || (() => true);
    const item = ITEMS[opts.item] || {};
    const tex = opts.texture || item.icon || 'sparkle';
    const img = this.add.image(opts.x, opts.y, tex).setOrigin(0.5, 1).setDepth(opts.y);
    const c = { ...opts, img };
    const carried = () => GameState.state.carrying && GameState.state.carrying.id === id;
    img.setVisible(!carried());
    this.addInteractable({
      x: opts.x,
      y: opts.y,
      label: opts.label || `Pick up ${item.name || id}`,
      priority: 1,
      enabled: () => img.active && img.visible && !GameState.state.carrying && when(),
      action: () => {
        GameState.state.carrying = { id, item: opts.item, texture: tex };
        img.setVisible(false);
        if (opts.onPickup) opts.onPickup();
        AudioManager.sfx('pickup');
        this.refreshCarry();
        EventBus.emit('item:pickup', opts.item, { id });
      },
    });
    return c;
  }

  // A place where carried things can be dropped.
  // opts: { x, y, accepts: tag or item id (or null for anything), label, onDrop(carry) }
  addDropZone(opts) {
    const accepts = (carry) => {
      if (!carry) return false;
      if (!opts.accepts) return true;
      const item = ITEMS[carry.item] || {};
      return carry.item === opts.accepts || item.tag === opts.accepts;
    };
    this.addInteractable({
      x: opts.x,
      y: opts.y,
      label: opts.label || 'Put it here',
      priority: 2,
      range: opts.range || 26,
      enabled: () => accepts(GameState.state.carrying),
      action: () => {
        const carry = GameState.state.carrying;
        GameState.state.carrying = null;
        GameState.setFlag(`delivered_${carry.id}`, true);
        GameState.save();
        AudioManager.sfx('confirm');
        this.refreshCarry();
        const item = ITEMS[carry.item] || {};
        EventBus.emit('item:deliver', carry.item, { tag: item.tag, id: carry.id, zone: opts.id });
        if (opts.onDrop) opts.onDrop(carry);
      },
    });
  }

  // where to put Jash if the game is loaded from here (CityScene changes it on the jetski)
  savedPosition() {
    return { x: this.player.x, y: this.player.y, facing: this.player.facing };
  }

  refreshCarry() {
    if (this.riding) return;
    const carry = GameState.state.carrying;
    this.player.setCarry(carry ? carry.texture : null);
  }

  // Mission scripts can take over a conversation: return true if handled.
  onTalk(npcId, fn) {
    (this.talkHooks[npcId] = this.talkHooks[npcId] || []).push(fn);
  }

  // Opens a pop-up scene (a menu, a builder...) on top. The world pauses
  // until the pop-up calls scene.resume(world).
  openPopup(key, data = {}) {
    this.player.setVelocity(0, 0);
    this.ui.hidePrompt();
    this.scene.pause();
    this.scene.launch(key, { world: this.scene.key, ...data });
    this.scene.bringToTop(key);
  }

  runTalkHook(npcId) {
    return (this.talkHooks[npcId] || []).some((fn) => fn());
  }

  // ---------------------------------------------------------------- mini-games
  // Runs a mini-game on top of this scene (see src/minigames/).
  startMinigame(id, onDone) {
    if (this.transitioning) return;
    this.player.setVelocity(0, 0);
    this.ui.hidePrompt();
    this.ui.setEdgeMarker(null);
    this.ui.scene.setVisible(false);
    this.scene.pause();
    const result = (won, stats) => {
      this.ui.scene.setVisible(true);
      this.scene.resume();
      AudioManager.playMusic(this.music);
      if (onDone) onDone(won, stats);
    };
    this.scene.launch('Minigame', { id, onDone: result });
    this.scene.bringToTop('Minigame');
  }

  // ---------------------------------------------------------------- actions
  say(conv, opts = {}) {
    this.player.setVelocity(0, 0);
    this.ui.startDialogue(conv, opts);
  }

  talkTo(npc, conv, opts = {}) {
    npc.talking = true;
    npc.setVelocity(0, 0);
    npc.faceTowards(this.player.x, this.player.y);
    this.player.face(
      Math.abs(npc.x - this.player.x) > Math.abs(npc.y - this.player.y)
        ? npc.x < this.player.x ? 'left' : 'right'
        : npc.y < this.player.y ? 'up' : 'down',
    );
    const onEnd = opts.onEnd;
    this.say(conv, {
      ...opts,
      onEnd: () => {
        npc.talking = false;
        if (onEnd) onEnd();
      },
    });
  }

  goTo(sceneKey, spawn) {
    if (this.transitioning) return;
    this.transitioning = true;
    this.player.frozen = true;
    this.player.setVelocity(0, 0);
    AudioManager.sfx('door');
    if (this.ui && this.ui.ready) this.ui.hidePrompt();
    this.ui.setEdgeMarker(null);
    GameState.state.location = { scene: sceneKey, spawn, x: null, y: null };
    GameState.save();
    this.cameras.main.fadeOut(300, 18, 11, 28);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(sceneKey, { spawn }));
  }

  openOverlay(key) {
    if (this.transitioning || !this.ui || this.ui.isBusy()) return;
    if (this.scene.isPaused()) return;
    const sp = this.savedPosition();
    GameState.setLocation(this.scene.key, sp.x, sp.y, sp.facing);
    GameState.save();
    this.ui.hidePrompt();
    AudioManager.sfx('select');
    this.scene.pause();
    this.scene.launch(key, { world: this.scene.key });
    this.scene.bringToTop(key);
  }

  // ---------------------------------------------------------------- ambience
  buildAmbience() {
    // sunset colour wash + vignette, fixed to the camera
    const cam = this.cameras.main;
    const vw = cam.width / WORLD_ZOOM;
    const vh = cam.height / WORLD_ZOOM;
    this.ambience = this.add
      .image(cam.width / 2, cam.height / 2, 'ambient')
      .setScrollFactor(0)
      .setDisplaySize(vw, vh)
      .setDepth(9000)
      .setAlpha(this.ambienceAlpha != null ? this.ambienceAlpha : 0.22);
    this.vignette = this.add
      .image(cam.width / 2, cam.height / 2, 'vignette')
      .setScrollFactor(0)
      .setDisplaySize(vw, vh)
      .setDepth(9001);
  }

  addGlow(x, y, color, scale = 1, alpha = 0.5, flicker = false) {
    const g = this.add.image(x, y, 'glow').setTint(color).setBlendMode(Phaser.BlendModes.ADD).setScale(scale).setAlpha(alpha);
    g.setDepth(8000);
    if (flicker) {
      this.tweens.add({ targets: g, alpha: alpha * 0.55, duration: Phaser.Math.Between(80, 160), yoyo: true, repeat: -1, repeatDelay: Phaser.Math.Between(1500, 4000) });
    } else {
      this.tweens.add({ targets: g, alpha: alpha * 0.8, duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    }
    return g;
  }

  // ---------------------------------------------------------------- update loop
  update(time, delta) {
    if (!this.player) return;
    const uiReady = this.ui && this.ui.ready;
    const busy = !uiReady || this.ui.isBusy() || this.transitioning;
    this.player.frozen = busy;
    this.player.update(time, delta);
    this.npcs.forEach((n) => n.update(time, delta));
    this.updateWorld(time, delta);

    // always consume key presses so they don't fire later
    const pressed =
      Phaser.Input.Keyboard.JustDown(this.keyE) ||
      Phaser.Input.Keyboard.JustDown(this.keySpace) ||
      Phaser.Input.Keyboard.JustDown(this.keyEnter);

    if (!uiReady) return;
    this.updateMarker();
    if (busy) {
      this.ui.hidePrompt();
      return;
    }

    // exits
    for (const ex of this.exits) {
      const p = this.player;
      if (p.x > ex.x && p.x < ex.x + ex.w && p.y > ex.y && p.y < ex.y + ex.h) {
        this.goTo(ex.target, ex.spawn);
        return;
      }
    }
    // zones
    for (const z of this.zones) {
      const p = this.player;
      const inside = p.x > z.x && p.x < z.x + z.w && p.y > z.y && p.y < z.y + z.h;
      if (inside && !z.inside) EventBus.emit('zone:enter', z.id);
      z.inside = inside;
    }

    // nearest interactable
    const lp = this.player.lookPoint;
    let best = null;
    let bestD = Infinity;
    for (const it of this.interactables) {
      if (!it.enabled()) continue;
      const ix = typeof it.x === 'function' ? it.x() : it.x;
      const iy = typeof it.y === 'function' ? it.y() : it.y;
      const d = Phaser.Math.Distance.Between(lp.x, lp.y, ix, iy);
      const score = d - (it.priority || 0) * 12; // mission things win over decoration
      if (d < it.range && score < bestD) {
        best = it;
        bestD = score;
      }
    }
    if (best) {
      const cam = this.cameras.main;
      const label = typeof best.label === 'function' ? best.label() : best.label;
      const ix = typeof best.x === 'function' ? best.x() : best.x;
      const iy = typeof best.y === 'function' ? best.y() : best.y;
      const py = typeof best.promptY === 'function' ? best.promptY() : best.promptY != null ? best.promptY : iy - 30;
      const sx = (ix - cam.worldView.x) * cam.zoom;
      const sy = (py - cam.worldView.y) * cam.zoom;
      this.ui.showPrompt(fillNames(label), sx, sy);
      if (pressed) best.action();
    } else {
      this.ui.hidePrompt();
    }
  }

  updateMarker() {
    const obj = MissionManager.currentObjective;
    const m = obj && obj.marker;
    if (!m || m.scene !== this.scene.key || (m.when && !m.when()) || (this.ui && this.ui.cutscene > 0)) {
      this.marker.setVisible(false);
      this.ui.setEdgeMarker(null);
      return;
    }
    const k = this.units === 'tiles' ? TILE : 1;
    const wx = m.x * TILE;
    const wy = m.y * TILE;
    const bob = Math.sin(this.time.now / 200) * 3;
    this.marker.setPosition(wx, wy - 26 + bob).setVisible(true);
    const cam = this.cameras.main;
    this.ui.setEdgeMarker((wx - cam.worldView.x) * cam.zoom, (wy - 20 - cam.worldView.y) * cam.zoom);
    return k;
  }
}
