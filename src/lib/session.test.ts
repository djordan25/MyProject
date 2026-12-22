import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import { buildSession } from './session';
import { recallItems } from './recall';
import { emptyProgress, type Progress } from './progress';

const DAY = 864e5;

describe('daily session quiz', () => {
  it('brings back quiz questions from any lesson once they are due, oldest first, up to five', () => {
    const now = 1_000 * DAY;
    const ids = topics.slice(-3).flatMap((t) => t.quiz.slice(0, 3).map((q) => q.id));
    const p: Progress = {
      ...emptyProgress(),
      quizLog: Object.fromEntries(ids.map((id) => [id, 1])),
      quizDue: Object.fromEntries(ids.map((id, n) => [id, { due: now - (n + 1) * DAY, streak: 2 }])),
    };
    const s = buildSession(p, null, now);
    expect(s.quizReviews).toBe(5);
    expect(s.quiz.slice(0, 5).map((q) => q.id)).toEqual([...ids].reverse().slice(0, 5));
  });

  it('brings back up to three due recall items, missed ones first, and none that are not due or never tried', () => {
    const now = 1_000 * DAY;
    const keys = topics.slice(5, 7).flatMap(recallItems).filter((r) => r.kind === 'key').map((r) => r.id).slice(0, 6);
    expect(keys).toHaveLength(6);
    const p: Progress = {
      ...emptyProgress(),
      quizLog: Object.fromEntries(keys.map((id, n) => [id, n === 3 ? 0 : 1])),
      quizDue: Object.fromEntries(keys.map((id, n) => [id, { due: n === 0 ? now + DAY : now - n * DAY, streak: 1 }])),
    };
    expect(buildSession(p, null, now).recall.map((r) => r.id)).toEqual([keys[3], keys[5], keys[4]]);
    expect(buildSession({ ...p, quizLog: { [keys[0]]: 1 } }, null, now).recall).toEqual([]);
    expect(buildSession(emptyProgress(), null, now).recall).toEqual([]);
  });

  it('asks two new questions when nothing is due', () => {
    const s = buildSession(emptyProgress(), null, 1_000 * DAY);
    expect(s.quizReviews).toBe(0);
    expect(s.quiz).toHaveLength(2);
  });
});
