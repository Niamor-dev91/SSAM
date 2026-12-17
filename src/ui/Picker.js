import * as THREE from 'three';

/**
 * Raycast-based hover picking over the pickable meshes.
 */
export class Picker {
  constructor(camera, domElement, pickables, onHover) {
    this.camera = camera;
    this.domElement = domElement;
    this.pickables = pickables;
    this.onHover = onHover;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.handleMove = this.handleMove.bind(this);
    this.domElement.addEventListener('pointermove', this.handleMove);
  }

  handleMove(event) {
    const rect = this.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, false);
    this.onHover(hits.length > 0 ? hits[0].object : null);
  }

  dispose() {
    this.domElement.removeEventListener('pointermove', this.handleMove);
  }
}
