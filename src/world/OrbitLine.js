import * as THREE from 'three';
import { ellipsePoint } from './units.js';

/**
 * Visual elliptical orbit path in the XZ plane, with the Sun at one focus.
 */
export class OrbitLine {
  constructor(data) {
    const segments = 256;
    const eccentricity = data.eccentricity ?? 0;
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const anomaly = (i / segments) * Math.PI * 2;
      const { x, z } = ellipsePoint(data.distanceAU, eccentricity, anomaly);
      points.push(new THREE.Vector3(x, 0, z));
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
