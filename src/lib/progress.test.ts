import { describe, expect, it } from 'vitest';
import { dayStart, daysPracticed, daysTo, emptyProgress, isDue, localDate, nextReview, progress, questionDue, reviewAfter, topicCompletion, topicSealed, type Progress } from './progress';

const DAY = 24 * 60 * 60 * 1000;

describe('spaced repetition', () => {
  it('lengthens the interval with each correct answer and resets on a miss', () => {
    const a = nextReview(undefined, 'got', 0);
    expect(a).toEqual({ due: dayStart(0, 1), streak: 1 });
    const b = nextReview(a, 'got', 0);
    expect(b).toEqual({ due: dayStart(0, 3), streak: 2 });
    expect(nextReview({ due: 0, streak: 4 }, 'got', 0).due).toBe(dayStart(0, 30));
    expect(nextReview({ due: 0, streak: 9 }, 'got', 0).due).toBe(dayStart(0, 120));
    expect(nextReview(b, 'review', 5)).toEqual({ due: 5, streak: 0 });
  });

  it('has what was practiced in the evening ready the next morning', () => {
    const evening = new Date(2026, 4, 11, 21, 30).getTime();
    const { due } = nextReview(undefined, 'solid', evening);
    expect(due).toBeGreaterThan(new Date(2026, 4, 11, 23, 59).getTime());
    expect(due).toBeLessThan(new Date(2026, 4, 12, 6).getTime());
    expect(daysTo(due, evening)).toBe(1);
    expect(daysTo(nextReview(undefined, 'teach', evening).due, evening)).toBe(14);
    expect(daysTo(nextReview(undefined, 'again', evening).due, evening)).toBe(0);
  });

  it('treats unseen, missed and expired objections as due', () => {
    const p: Progress = {
      ...emptyProgress(),
      lessonsRead: {},
      quizBest: {},
      drills: { missed: 'review', fresh: 'got', old: 'got', legacy: 'got' },
      review: { fresh: { due: 10 * DAY, streak: 1 }, old: { due: 1 * DAY, streak: 1 } },
      notes: {},
      confidence: {},
      days: [], verses: [], conversations: [],
    };
    const now = 2 * DAY;
    expect(isDue(p, 'unseen', now)).toBe(true);
    expect(isDue(p, 'missed', now)).toBe(true);
    expect(isDue(p, 'old', now)).toBe(true);
    expect(isDue(p, 'legacy', now)).toBe(true);
    expect(isDue(p, 'fresh', now)).toBe(false);
  });

  it('brings an objection rated shaky back the next day, as its button says, and one rated again at once', () => {
    progress.reset();
    progress.rateDrill('a', 'shaky');
    progress.rateDrill('b', 'again');
    const p = JSON.parse(progress.exportJson()) as Progress;
    expect(isDue(p, 'a')).toBe(false);
    expect(isDue(p, 'a', Date.now() + DAY)).toBe(true);
    expect(isDue(p, 'b')).toBe(true);
    progress.reset();
  });
});

describe('going over an objection again before its date', () => {
  const rated = (...levels: ('again' | 'shaky' | 'solid' | 'teach')[]) => {
    progress.reset();
    for (const l of levels) progress.rateDrill('a', l);
    const p = JSON.parse(progress.exportJson()) as Progress;
    progress.reset();
    return daysTo(p.review.a.due);
  };
  it('does not rush it', () => {
    expect(rated('solid', 'solid', 'solid', 'solid', 'solid')).toBe(1);
    expect(rated('teach', 'teach', 'solid')).toBe(14);
  });
  it('still takes a new judgment of it', () => {
    expect(rated('solid', 'teach')).toBe(14);
    expect(rated('teach', 'shaky')).toBe(1);
    expect(rated('shaky', 'solid')).toBe(1);
    expect(rated('teach', 'again')).toBe(0);
  });
});

describe('a record that cannot be quite right', () => {
  it('brings back at once what was practiced while the clock was ahead', () => {
    const p: Progress = { ...emptyProgress(), drills: { a: 'got' }, review: { a: { due: Date.now() + 700 * DAY, streak: 1 } }, quizLog: { q: 1 }, quizDue: { q: { due: Date.now() + 700 * DAY, streak: 1 } } };
    expect(isDue(p, 'a')).toBe(true);
    expect(questionDue(p, 'q')).toBe(true);
    expect(daysTo(reviewAfter(p, 'a', 'solid').due)).toBe(3);
  });

  it('loses only its damaged entries', () => {
    const data = {
      ...emptyProgress(), xp: 1e400, confidence: { a: 'solid', b: 'very' }, drills: { a: 'got', b: 5 }, xpDays: { '2026-12-01': '5', '2026-12-02': 7 },
      review: { a: { due: 'never', streak: 1 }, b: { due: 5, streak: 1 }, c: null }, played: { a: { at: 1, right: 'yes' }, b: { at: 1, right: false } }, days: ['2026-12-01', 4], conversations: [{ date: '2026-12-01', who: 'Sam', notes: 'Long talk' }, 'x'],
    };
    expect(progress.importJson(JSON.stringify(data).replace('"xp":null', '"xp":1e400'))).toBe(true);
    const p = JSON.parse(progress.exportJson()) as Progress;
    progress.reset();
    expect(p).toMatchObject({ xp: 0, confidence: { a: 'solid' }, drills: { a: 'got' }, xpDays: { '2026-12-02': 7 }, review: { b: { due: 5, streak: 1 } }, played: { b: { at: 1, right: false } }, days: ['2026-12-01'] });
    expect(Object.keys(p.played)).toEqual(['b']);
    expect([Object.keys(p.confidence), Object.keys(p.drills), Object.keys(p.xpDays), Object.keys(p.review)]).toEqual([['a'], ['a'], ['2026-12-02'], ['b']]);
    expect(p.conversations).toEqual([{ id: 'mended-0', date: '2026-12-01', who: 'Sam', notes: 'Long talk', next: '', objectionIds: [] }]);
  });
});

describe('confidence ratings', () => {
  it('schedules each level differently', () => {
    expect(nextReview(undefined, 'again', 5)).toEqual({ due: 5, streak: 0 });
    expect(nextReview({ due: 0, streak: 3 }, 'shaky', 0)).toEqual({ due: dayStart(0, 1), streak: 0 });
    expect(nextReview({ due: 0, streak: 1 }, 'solid', 0)).toEqual({ due: dayStart(0, 3), streak: 2 });
    expect(nextReview(undefined, 'teach', 0)).toEqual({ due: dayStart(0, 14), streak: 4 });
    expect(nextReview({ due: 0, streak: 4 }, 'teach', 0)).toEqual({ due: dayStart(0, 60), streak: 6 });
    expect(daysTo(reviewAfter(emptyProgress(), 'a', 'solid').due)).toBe(1);
  });

  it('maps levels onto mastery and records the practice day', () => {
    progress.reset();
    progress.rateDrill('a', 'shaky');
    progress.rateDrill('b', 'teach');
    const p = JSON.parse(progress.exportJson()) as Progress;
    expect(p.drills).toEqual({ a: 'review', b: 'got' });
    expect(p.confidence).toEqual({ a: 'shaky', b: 'teach' });
    expect(p.days).toEqual([localDate(Date.now())]);
    progress.reset();
  });

  it('counts practice days in the last week', () => {
    const now = new Date(2026, 10, 17, 12).getTime();
    const p = { days: ['2026-11-01', '2026-11-11', '2026-11-12', '2026-11-16', '2026-11-17'] } as Progress;
    expect(daysPracticed(p, now)).toBe(4);
  });
});

describe('readiness and seals', () => {
  const base: Progress = emptyProgress();

  it('weights objections by confidence, counting old ratings as Solid or Again', () => {
    const p: Progress = { ...base, confidence: { a: 'shaky', b: 'teach' }, drills: { a: 'review', b: 'got', c: 'got', d: 'review' } };
    expect(topicCompletion(p, 't', ['a', 'b', 'c', 'd'])).toBeCloseTo((0 + 0 + 2.5 / 4) / 3);
  });

  it('seals a topic only with the lesson, an 80% quiz and every objection Solid or better', () => {
    const p: Progress = { ...base, lessonsRead: { t: true }, quizBest: { t: 0.8 }, confidence: { a: 'solid', b: 'teach' } };
    expect(topicSealed(p, 't', ['a', 'b'])).toBe(true);
    expect(topicSealed({ ...p, quizBest: { t: 0.7 } }, 't', ['a', 'b'])).toBe(false);
    expect(topicSealed({ ...p, confidence: { a: 'shaky', b: 'teach' } }, 't', ['a', 'b'])).toBe(false);
    expect(topicSealed({ ...p, lessonsRead: {} }, 't', ['a', 'b'])).toBe(false);
  });
});

describe('backup', () => {
  it('round-trips progress and rejects invalid files', () => {
    progress.reset();
    progress.markLessonRead('some-topic');
    progress.rateDrill('some-objection', 'got');
    progress.setNote('some-topic', 'remember Luke 1');
    const backup = progress.exportJson();
    progress.reset();
    expect(JSON.parse(progress.exportJson()).lessonsRead).toEqual({});
    expect(progress.importJson(backup)).toBe(true);
    expect(JSON.parse(progress.exportJson()).lessonsRead).toEqual({ 'some-topic': true });
    expect(JSON.parse(progress.exportJson()).notes).toEqual({ 'some-topic': 'remember Luke 1' });
    expect(progress.importJson('not json')).toBe(false);
    expect(progress.importJson('{"foo":1}')).toBe(false);
    expect(progress.importJson('{"drills":null,"lessonsRead":{}}')).toBe(false);
    progress.reset();
  });

  it('leaves out the damaged parts of a file and keeps the rest', () => {
    const file = { drills: { a: 'got' }, lessonsRead: { t: true }, days: null, verses: { 0: 'John 1:1' }, conversations: 'none', xp: '12', freezes: 0, awards: { first: '2026-11-01' } };
    expect(progress.importJson(JSON.stringify(file))).toBe(true);
    const p = JSON.parse(progress.exportJson()) as Progress;
    expect(p).toEqual({ ...emptyProgress(), drills: { a: 'got' }, lessonsRead: { t: true }, freezes: 0, awards: { first: '2026-11-01' } });
    progress.reset();
  });
});

describe('conversation journal', () => {
  it('stores entries newest first and makes tagged, practiced objections due again', () => {
    progress.reset();
    progress.rateDrill('known', 'teach');
    const before = JSON.parse(progress.exportJson()) as Progress;
    expect(isDue(before, 'known')).toBe(false);
    progress.addConversation({ date: '2026-11-20', who: 'Sam', notes: 'Went well', next: '', objectionIds: ['known', 'never-practiced'] });
    const after = JSON.parse(progress.exportJson()) as Progress;
    expect(after.conversations).toHaveLength(1);
    expect(after.conversations[0].who).toBe('Sam');
    expect(isDue(after, 'known')).toBe(true);
    expect(after.review['never-practiced']).toBeUndefined();
    progress.removeConversation(after.conversations[0].id);
    expect((JSON.parse(progress.exportJson()) as Progress).conversations).toEqual([]);
    progress.reset();
  });
});
