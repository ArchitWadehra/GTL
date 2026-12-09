import InteriorScene from './InteriorScene.js';
import MissionManager from '../systems/MissionManager.js';

// A location made entirely from an entry in data/locations.js.
// main.js creates one of these for every entry.
export default class LocationScene extends InteriorScene {
  constructor(def) {
    super(def.key, { music: def.music || 'home', locationName: def.name });
    this.def = def;
    this.ambienceAlpha = def.ambience != null ? def.ambience : 0.12;
  }

  buildWorld() {
    const def = this.def;
    this.buildInterior(def.map, `ground_${def.key}`);
    (def.npcs || []).forEach((n) => {
      const npc = this.addNPC({ id: n.id, x: n.x, y: n.y, facing: n.facing || 'down', wander: n.wander || null, speed: n.speed });
      if (n.behindCounter) npc.body.enable = false;
      this.people[n.id] = npc;
      const tp = n.talkPoint || null;
      if (n.talk) {
        this.addInteractable({
          x: tp ? tp.x : () => npc.x,
          y: tp ? tp.y : () => npc.y - 4,
          promptY: () => npc.y - 40,
          label: `Talk to ${npc.name}`,
          // a mission script can take over the conversation (scene.onTalk)
          action: () => this.runTalkHook(n.id) || this.talkTo(npc, n.talk),
        });
      }
    });
    // doors to other places: { x, y, label, target, spawn, opensWith, locked }
    (def.doors || []).forEach((d) => {
      this.addInteractable({
        x: d.x,
        y: d.y,
        label: d.label,
        action: () => {
          if (d.opensWith && !MissionManager.isReached(d.opensWith)) this.say(d.locked || [{ speaker: 'thought', text: 'Locked.' }]);
          else this.goTo(d.target, d.spawn);
        },
      });
    });
    (def.glows || []).forEach(([x, y, color, scale, alpha]) => this.addGlow(x, y, color, scale, alpha));
  }
}
