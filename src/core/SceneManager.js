import * as THREE from 'three';

/**
 * Owns the THREE.Scene. The only light source is the sun itself
 * (added by SolarSystem); the background stays pure deep space.
 */
export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
  }

  add(object) {
    this.scene.add(object);
  }

  remove(object) {
    this.scene.remove(object);
  }
}
