import * as THREE from 'three';
import { auToUnits } from './units.js';

/**
 * Visual circular orbit path in the XZ plane.
 */
export class OrbitLine {
  constructor(distanceAU) {
    const radius = auToUnits(distanceAU);
    const segments = 128;
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      points.push(new THREE.Vector3(radius * Math.cos(angle), 0, radius * Math.sin(angle)));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: 0x3a3a55,
      transparent: true,
      opacity: 0.7,
    });
    this.line = new THREE.LineLoop(geometry, material);
  }
}
