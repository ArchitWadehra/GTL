import EventBus from './EventBus.js';
import GameState from './GameState.js';
import MissionManager from './MissionManager.js';
import { runCutscene } from './Cutscene.js';
import { actOf } from '../data/story.js';
import { setupMissionScripts } from '../missions/index.js';

// Decides what happens BETWEEN missions:
//  - plays the act card + intro of the next mission, then starts it
//  - reveals scrapbook memories earned by the last mission
class StoryDirectorClass {
  constructor() {
    this.scene = null;
    this.busy = false;
  }

  init() {
    if (this.ready) return;
    this.ready = true;
    EventBus.on('mission:completeClosed', () => this.afterComplete());
  }

  // Each world scene calls this once the UI is ready.
  sceneReady(scene) {
    this.scene = scene;
    this.busy = false;
    this.checkPending(700);
  }

  // Start the upcoming mission if it's playable and allowed in this scene.
  checkPending(delay = 700) {
    const scene = this.scene;
    if (!scene || this.busy) return;
    const mission = MissionManager.upcoming;
    if (!mission || mission.status !== 'ready' || MissionManager.isCompleted(mission.id)) return;
    if (mission.introScene && mission.introScene !== scene.scene.key) return;
    this.busy = true;
    scene.time.delayedCall(delay, () => {
      if (this.scene !== scene || !scene.sys.isActive()) {
        this.busy = false;
        return;
      }
      const steps = [];
      // let the next mission put its things in place (behind a fade if asked)
      if (mission.introFade) {
        steps.push({ fadeOut: 500 }, { call: (sc, done) => { setupMissionScripts(sc); done(); } }, { fadeIn: 500 });
      } else setupMissionScripts(scene);
      const act = actOf(mission.id);
      if (act && act.missions[0] === mission.id) steps.push({ actCard: act.id });
      steps.push(...(mission.intro || []));
      runCutscene(scene, steps, () => {
        this.busy = false;
        MissionManager.start(mission.id);
      });
    });
  }

  afterComplete() {
    const scene = this.scene;
    if (!scene) return;
    const reveals = (MissionManager.newMemories || []).map((id) => ({ memory: id }));
    MissionManager.newMemories = [];
    this.busy = true;
    runCutscene(scene, [{ wait: 400 }, ...reveals], () => {
      this.busy = false;
      this.checkPending(2000);
    });
  }
}

const StoryDirector = new StoryDirectorClass();
export default StoryDirector;
