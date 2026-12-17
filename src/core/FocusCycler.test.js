import { describe, it, expect } from 'vitest';
import { FocusCycler } from './FocusCycler.js';

describe('FocusCycler', () => {
  it('cycles through objects in order and wraps around', () => {
    const cycler = new FocusCycler(['sun', 'mercury', 'venus']);
    expect(cycler.current()).toBe('sun');
    expect(cycler.next()).toBe('mercury');
    expect(cycler.next()).toBe('venus');
    expect(cycler.next()).toBe('sun');
  });

  it('reset() goes back to the first object', () => {
    const cycler = new FocusCycler(['a', 'b']);
    cycler.next();
    cycler.next();
    cycler.reset();
    expect(cycler.current()).toBe('a');
  });

  it('throws on an empty list', () => {
    expect(() => new FocusCycler([])).toThrow();
  });
});
