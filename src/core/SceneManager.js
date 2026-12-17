import * as THREE from 'three';
import { STAR_COUNT } from '../config/constants.js';

/**
 * Owns the THREE.Scene: starfield background and global atmosphere.
 */
export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
    this.addStarfield();
  }

  addStarfield() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT * 3; i += 3) {
      // Random point on a far sphere shell.
      const r = 800 + Math.random() * 400;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: false });
    const stars = new THREE.Points(geometry, material);
    this.scene.add(stars);
  }

  add(object) {
    this.scene.add(object);
  }

  remove(object) {
    this.scene.remove(object);
  }
}
