import { beforeEach, describe, expect, it, vi } from 'vitest';
import { colorTop } from './theme';

/** A stand-in for the page: only what painting the theme touches. */
let top: string;
beforeEach(() => {
  top = '';
  vi.stubGlobal('document', {
    documentElement: { dataset: {} },
    querySelector: () => ({ setAttribute: (_: string, color: string) => { top = color; } }),
  });
  return () => vi.unstubAllGlobals();
});

const tone = (color: string) => () => ({ color, dark: true });

describe('the color at the top of the screen', () => {
  it('is the page’s own while the page asks for one, and the theme’s again afterward', () => {
    const done = colorTop(tone('red'));
    expect(top).toBe('red');
    done();
    expect(top).toBe('#f8fafd');
  });

  it('is the theme’s when the page has no card to show', () => {
    const done = colorTop(() => null);
    expect(top).toBe('#f8fafd');
    done();
  });

  it('goes to the page opened last, and back to the one before when that closes', () => {
    const feed = colorTop(tone('red'));
    const round = colorTop(tone('night'));
    expect(top).toBe('night');
    round();
    expect(top).toBe('red');
    feed();
  });

  it('stays with what lies over the page until that has gone', () => {
    const welcome = colorTop(tone('blue'), true);
    const feed = colorTop(tone('red'));
    expect(top).toBe('blue');
    // The card under it changes meanwhile.
    feed();
    const next = colorTop(tone('white'));
    expect(top).toBe('blue');
    welcome();
    expect(top).toBe('white');
    next();
    expect(top).toBe('#f8fafd');
  });

  it('survives the page under it closing first', () => {
    const feed = colorTop(tone('red'));
    const welcome = colorTop(tone('blue'), true);
    feed();
    expect(top).toBe('blue');
    welcome();
    expect(top).toBe('#f8fafd');
  });
});
