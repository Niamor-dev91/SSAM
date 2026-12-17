import { Renderer } from './Renderer.js';
import { SceneManager } from './SceneManager.js';
import { CameraRig } from './CameraRig.js';
import { Loop } from './Loop.js';

/**
 * Application orchestrator: wires renderer, scene, camera and loop.
 * The world (solar system) registers itself via setWorld().
 */
export class App {
  constructor(container) {
    this.container = container;
    this.renderer = new Renderer(container);
    this.sceneManager = new SceneManager();
    this.cameraRig = new CameraRig(container);
    this.world = null;
    this.loop = new Loop((deltaDays, elapsedDays) => this.onTick(deltaDays, elapsedDays));

    this.handleResize = this.handleResize.bind(this);
    window.addEventListener('resize', this.handleResize);
  }

  setWorld(world) {
    this.world = world;
  }

  onTick(deltaDays, elapsedDays) {
    if (this.world) {
      this.world.update(deltaDays, elapsedDays);
    }
    this.cameraRig.update();
    this.renderer.render(this.sceneManager.scene, this.cameraRig.camera);
  }

  handleResize() {
    const { clientWidth, clientHeight } = this.container;
    this.cameraRig.setAspect(clientWidth, clientHeight);
  }

  start() {
    this.loop.start();
  }
}
