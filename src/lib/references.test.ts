import { describe, expect, it } from 'vitest';
import { parseRef } from './references';

describe('links to a hadith', () => {
  it('go where the site has it: some numbers in Sahih Muslim need a letter, and part of Musnad Ahmad is not there', () => {
    expect(parseRef('Sahih Muslim 1602')?.url).toBe('https://sunnah.com/muslim:1602');
    for (const n of [969, 1731, 2816]) expect(parseRef(`Sahih Muslim ${n}`)?.url).toBe(`https://sunnah.com/muslim:${n}a`);
    expect(parseRef('Musnad Ahmad 1407')?.url).toBe('https://sunnah.com/ahmad:1407');
    expect(parseRef('Musnad Ahmad 3422')).toEqual({ kind: 'hadith', number: 3422 });
  });
});
