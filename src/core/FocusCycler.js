/**
 * Cycles through a list of focus targets in order.
 * next() returns the following object, wrapping around to the first.
 */
export class FocusCycler {
  constructor(objects) {
    if (objects.length === 0) {
      throw new Error('FocusCycler needs at least one object');
    }
    this.objects = objects;
    this.index = 0;
  }

  next() {
    this.index = (this.index + 1) % this.objects.length;
    return this.objects[this.index];
  }

  current() {
    return this.objects[this.index];
  }

  reset() {
    this.index = 0;
  }
}
