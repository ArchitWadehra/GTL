// ============================================================
//  MISSION 003: THE GREAT FOOD HEIST
//  Chilly's: talk to Chilly -> menu pop-up -> takeout bag on the counter.
//  Home: talk to Ishi -> dinner + rom-com on the couch (a cutscene).
//  The menu and Ishi's food comments live in src/data/food.js.
// ============================================================
import Phaser from 'phaser';
import MissionManager from '../systems/MissionManager.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { runCutscene } from '../systems/Cutscene.js';
import { DIALOGUE } from '../data/dialogue.js';
import { FOODS, ROMCOM } from '../data/food.js';
import { live } from './index.js';

const BAG = { x: 192, y: 70, ix: 192, iy: 100 };

export default {
  id: 'm003',
  setupScene(scene) {
    const key = scene.scene.key;
    if (key === 'Restaurant' && !scene.__m003) {
      scene.__m003 = true;
      setupRestaurant(scene);
    }
    if (key === 'Apartment' && live('m003') && !scene.__m003) {
      scene.__m003 = true;
      setupHome(scene);
    }
  },
};

// ---------------------------------------------------------------- Chilly's
function setupRestaurant(scene) {
  const chilly = scene.people && scene.people.chilly;
  const bag = scene.add.image(BAG.x, BAG.y, 'item_takeout').setOrigin(0.5, 1).setDepth(200);
  const glow = scene.addGlow(BAG.x, BAG.y - 6, 0xfff0a0, 0.5, 0.5);
  const showBag = () => {
    const on = MissionManager.isObjective('take_bag');
    bag.setVisible(on);
    glow.setVisible(on);
  };
  showBag();
  scene.tweens.add({ targets: bag, y: BAG.y - 2, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
  scene.addInteractable({
    x: BAG.ix,
    y: BAG.iy,
    priority: 1,
    promptY: BAG.y - 24,
    label: 'Take the takeout bag',
    enabled: () => bag.visible,
    action: () => {
      bag.setVisible(false);
      glow.setVisible(false);
      GameState.addItem('takeout');
      AudioManager.sfx('pickup');
      EventBus.emit('ui:toast', "GOT: CHILLY'S TAKEOUT", 'item_takeout');
      EventBus.emit('item:collect', 'takeout');
      scene.time.delayedCall(700, () => scene.say('takeout_pickup'));
    },
  });

  scene.onTalk('chilly', () => {
    if (MissionManager.isObjective('order')) {
      scene.talkTo(chilly, 'm003_chilly_hello', {
        onEnd: () =>
          scene.openPopup('FoodMenu', {
            onDone: (order) => {
              GameState.setFlag('m3_order', order);
              const lines = order.map((id) => ({ speaker: 'chilly', mood: 'happy', text: FOODS[id].chef }));
              scene.talkTo(chilly, [...lines, 'm003_chilly_done'], {
                onEnd: () => {
                  EventBus.emit('npc:talk', 'chilly_order');
                  showBag();
                },
              });
            },
          }),
      });
      return true;
    }
    if (MissionManager.isObjective('take_bag')) {
      scene.talkTo(chilly, 'm003_chilly_wait');
      return true;
    }
    if (MissionManager.isCompleted('m003')) {
      scene.talkTo(chilly, 'm003_chilly_after');
      return true;
    }
    return false; // Chilly's normal hello
  });
}

// ---------------------------------------------------------------- home
function setupHome(scene) {
  scene.onTalk('girlfriend', () => {
    if (!MissionManager.isActive('m003')) return false;
    if (MissionManager.isObjective('dinner') && GameState.hasItem('takeout')) {
      dinnerAndMovie(scene);
      return true;
    }
    const pool = DIALOGUE.m003_nag;
    const i = GameState.getFlag('m3_nag') || 0;
    GameState.setFlag('m3_nag', i + 1);
    scene.talkTo(scene.gf, pool[i % pool.length]);
    return true;
  });
}

// What Ishi says during dinner depends on what you ordered.
function dinnerLines(order) {
  const lines = [
    { speaker: 'girlfriend', mood: 'happy', text: `Okay. "${ROMCOM.title}". Two years. It's finally happening.` },
    { speaker: 'thought', text: 'She opens the bag like it is a treasure chest.' },
  ];
  if (GameState.getFlag('m3_ate')) lines.push('m003_caught');
  order.forEach((id) => lines.push({ speaker: 'girlfriend', mood: 'happy', text: FOODS[id].ishi, happy: 3 }));
  const desserts = order.filter((id) => FOODS[id].type === 'dessert');
  if (desserts.length) {
    lines.push({ speaker: 'girlfriend', mood: 'love', text: 'And you got DESSERT. Without me asking. Who raised you? Thank them.', happy: 8 });
  } else {
    lines.push({ speaker: 'jash', mood: 'nervous', text: '...I may have forgotten dessert.' });
    lines.push({ speaker: 'girlfriend', mood: 'angry', text: 'No dessert?! ...Fine. You are my dessert. Gross. I said it.' });
  }
  if (order.length === 1) lines.push({ speaker: 'girlfriend', mood: 'smug', text: 'One dish. For two people. Bold strategy.' });
  if (order.length >= 5) lines.push({ speaker: 'jash', mood: 'smug', text: 'I got five things. The bag was full. I asked.' });
  lines.push({ speaker: 'girlfriend', mood: 'sad', text: "I'm full. I can't finish this." });
  lines.push({ speaker: 'jash', mood: 'smug', text: 'Say no more. Leftover duty. My favourite duty.' });
  return lines;
}

function dinnerAndMovie(scene) {
  const order = GameState.getFlag('m3_order') || ['pizza'];
  const p = scene.player;
  const gf = scene.gf;
  const home = { gx: gf.x, gy: gf.y };
  let dark;
  let movie;
  let plates = [];
  let screenGlow;
  const sitDown = (sc, done) => {
    GameState.removeItem('takeout');
    gf.setEmote(null);
    p.body.enable = false;
    gf.body.enable = false;
    // a floor picnic on the rug, right in front of the TV
    p.setPosition(138, 132);
    p.face('up');
    gf.setPosition(164, 132);
    gf.face('up');
    // food on the rug
    plates = order.map((id, i) => {
      const x = 152 - (order.length - 1) * 11 + i * 22;
      const plate = sc.add.image(x, 112, 'plate').setOrigin(0.5, 1).setDepth(112);
      const food = sc.add.image(x, 109, `food_${id}`).setOrigin(0.5, 1).setDepth(113);
      return [plate, food];
    }).flat();
    // lights off, movie on
    dark = sc.add.rectangle(0, 0, sc.worldW, sc.worldH, 0x0a0614, 0.5).setOrigin(0).setDepth(4000);
    movie = sc.add.sprite(140, 46.5, 'movie_frames', 0).setDepth(4001);
    screenGlow = sc.addGlow(140, 60, 0x8fa8ff, 2.2, 0.35);
    screenGlow.setDepth(4002);
    sc.tweens.add({ targets: screenGlow, alpha: 0.2, duration: 700, yoyo: true, repeat: -1 });
    sc.cameras.main.stopFollow();
    sc.cameras.main.pan(150, 96, 10);
    done();
  };
  const frame = (n) => (sc, done) => {
    movie.setFrame(n);
    sc.cameras.main.flash(150, 255, 255, 255);
    done();
  };
  const hearts = (sc, done) => {
    AudioManager.sfx('heart');
    for (let i = 0; i < 12; i++) {
      const h = sc.add.image(151, 108, 'heart').setDepth(4100);
      sc.tweens.add({
        targets: h,
        x: 151 + Phaser.Math.Between(-30, 30),
        y: 108 - Phaser.Math.Between(20, 60),
        alpha: 0,
        duration: Phaser.Math.Between(800, 1400),
        delay: i * 60,
        onComplete: () => h.destroy(),
      });
    }
    done();
  };
  const standUp = (sc, done) => {
    [dark, movie, screenGlow, ...plates].forEach((o) => o && o.destroy());
    gf.setPosition(home.gx, home.gy);
    gf.face('down');
    p.setPosition(178, 132);
    p.face('left');
    p.body.enable = true;
    gf.body.enable = true;
    sc.cameras.main.startFollow(p, true, 0.12, 0.12);
    done();
  };
  const cry = order.includes('biryani') ? "It's the biryani. It's... spicy." : "It's the onions. In the food. That has no onions.";
  const steps = [
    { say: 'm003_home' },
    { fadeOut: 600 },
    { call: sitDown },
    { fadeIn: 700 },
    { say: dinnerLines(order) },
    { wait: 400 },
    { call: frame(1) },
    {
      say: [
        { speaker: 'girlfriend', mood: 'nervous', text: 'Wait wait wait. This is the part. The rain part. With the boat.' },
        { speaker: 'girlfriend', mood: 'sad', text: "He built her the HOUSE, Jash. The whole house. I'm not crying. YOU'RE crying." },
        { speaker: 'jash', mood: 'nervous', text: cry },
      ],
    },
    { call: frame(2) },
    { call: hearts },
    { wait: 900 },
    {
      say: [
        { speaker: 'thought', text: 'Somewhere around the end credits, her head lands on my shoulder.' },
        { speaker: 'girlfriend', mood: 'love', text: "Best date. And we didn't even leave the couch.", happy: 10 },
        { speaker: 'jash', mood: 'nervous', text: 'Wait. Did we... actually finish it?' },
        { speaker: 'girlfriend', mood: 'smug', text: 'In the game, yes. In real life? Two years and counting. Hmph.' },
      ],
    },
    { fadeOut: 700 },
    { call: standUp },
    { fadeIn: 600 },
  ];
  runCutscene(scene, steps, () => EventBus.emit('npc:talk', 'girlfriend_dinner'));
}
