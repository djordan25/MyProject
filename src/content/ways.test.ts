import { describe, expect, it } from 'vitest';
import { topics } from './index';
import { OTHER_WAYS } from './ways';

const objections = new Map(topics.flatMap((t) => t.objections.map((o) => [o.id, o] as const)));

describe('the other ways of saying an answer', () => {
  for (const [id, { short, ask }] of Object.entries(OTHER_WAYS)) {
    it(`${id}: is short, asks something, and is there for a whole lesson`, () => {
      const o = objections.get(id)!;
      expect(o).toBeDefined();
      expect(short.length).toBeLessThanOrEqual(190);
      expect(short.length).toBeLessThan(o.response.length);
      expect(ask.length).toBeLessThanOrEqual(190);
      expect(ask).toContain('?');
      expect(`${short}${ask}`).not.toMatch(/['"—]/);
      const lesson = topics.find((t) => t.objections.includes(o))!;
      expect(lesson.objections.filter((x) => !(x.id in OTHER_WAYS)).map((x) => x.id)).toEqual([]);
    });
  }
});
