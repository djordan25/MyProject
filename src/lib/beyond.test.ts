import { describe, expect, it } from 'vitest';
import { BEYOND, beyondToday } from './beyond';

describe('what to do away from the app', () => {
  it('stays the same all day, and goes through them all in a week', () => {
    const at = (day: number, hour: number) => new Date(2027, 2, day, hour).getTime(); // clocks change in this month
    const week = Array.from({ length: 7 }, (_, i) => beyondToday(at(10 + i, 9)));
    expect(new Set(week)).toEqual(new Set(BEYOND));
    expect(beyondToday(at(12, 0))).toBe(beyondToday(at(12, 23)));
  });

  it('is short enough for a small phone, and scolds no one', () => {
    for (const line of BEYOND) {
      expect(line.length, line).toBeLessThanOrEqual(90);
      expect(line, line).not.toMatch(/should|must|haven’t|didn’t|don’t|forget|'/i);
    }
  });
});
