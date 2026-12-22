import { describe, expect, it } from 'vitest';
import { getTrack, ownTopics, topics } from '../content';
import { dueByTrack, dueItems, dueLabel, dueTotal } from './due';
import { emptyProgress, type Progress } from './progress';
import { recallItems, sectionOf } from './recall';
import { buildDueSession, DUE_ROUND } from './session';

const DAY = 864e5;
const now = 1_000 * DAY;

/** Everything in these topics answered before and due a day ago. */
function allDue(ts: typeof topics): Progress {
  const ids = ts.flatMap((t) => [...t.quiz, ...recallItems(t)]).map((x) => x.id);
  const objections = ts.flatMap((t) => t.objections).map((o) => o.id);
  const past = { due: now - DAY, streak: 1 };
  return {
    ...emptyProgress(),
    quizLog: Object.fromEntries(ids.map((id) => [id, 1])),
    quizDue: Object.fromEntries(ids.map((id) => [id, past])),
    drills: Object.fromEntries(objections.map((id) => [id, 'got'])),
    review: Object.fromEntries(objections.map((id) => [id, past])),
  };
}

describe('what is due', () => {
  it('is nothing for a new learner', () => {
    expect(dueByTrack(emptyProgress(), now)).toEqual([]);
  });

  it('counts each topic once, under its own track or sub-track', () => {
    const rows = dueByTrack(allDue(topics), now);
    const every = topics.reduce((n, t) => n + t.objections.length + t.quiz.length + recallItems(t).length, 0);
    expect(rows.reduce((n, r) => n + dueTotal(r.due), 0)).toBe(every);
    const sunni = ownTopics(getTrack('islam-sunni')!);
    expect(dueByTrack(allDue(sunni), now).map((r) => r.track.id)).toEqual(['islam-sunni']);
  });

  it('leaves out what is not due yet, and brings a miss back at once', () => {
    const [a, b, c] = topics[0].quiz;
    const p: Progress = {
      ...emptyProgress(),
      quizLog: { [a.id]: 1, [b.id]: 0, [c.id]: 1 },
      quizDue: { [a.id]: { due: now + DAY, streak: 1 }, [b.id]: { due: now + DAY, streak: 0 }, [c.id]: { due: now - DAY, streak: 1 } },
    };
    const due = dueItems(topics, p, now);
    expect(due.quiz.map((q) => q.id)).toEqual([b.id, c.id]);
    expect(dueLabel(due)).toBe('2 quiz questions');
  });

  it('builds a round only from the chosen topics and what is due, within the limits', () => {
    const p = allDue(topics);
    const sunni = ownTopics(getTrack('islam-sunni')!);
    const s = buildDueSession(sunni, p, now);
    expect([s.drills.length, s.recall.length, s.quiz.length]).toEqual([DUE_ROUND.objections, DUE_ROUND.recall, DUE_ROUND.quiz]);
    expect(s.drills.every((d) => d.kind === 'review' && sunni.includes(d.topic))).toBe(true);
    const bank = new Set(sunni.flatMap((t) => [...t.quiz, ...recallItems(t)]).map((x) => x.id));
    expect([...s.quiz, ...s.recall].every((x) => bank.has(x.id))).toBe(true);
    expect(new Set(s.recall.map(sectionOf)).size).toBe(s.recall.length);
    const none = buildDueSession(topics, emptyProgress(), now);
    expect([none.drills, none.recall, none.quiz]).toEqual([[], [], []]);
  });
});
