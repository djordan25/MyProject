import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import { buildSession } from './session';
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

  it('asks two new questions when nothing is due', () => {
    const s = buildSession(emptyProgress(), null, 1_000 * DAY);
    expect(s.quizReviews).toBe(0);
    expect(s.quiz).toHaveLength(2);
  });
});
