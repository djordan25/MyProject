import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from '../content';
import { drawQuestions, dueIn, missedIn, shuffleOptions } from './quizDraw';
import { answerRecorded, dayStart, questionDue } from './progress';

const q = (id: string): QuizQuestion => ({ id, question: id, options: ['a', 'b', 'c', 'd'], answer: 2, explanation: '' });
const DAY = 24 * 60 * 60 * 1000;
const bank = Array.from({ length: 40 }, (_, n) => q(`q${n}`));

describe('quiz draw', () => {
  it('asks missed questions first, up to half the round, then unseen ones before ones already known', () => {
    const quizLog: Record<string, number> = {};
    const later = Object.fromEntries(Array.from({ length: 40 }, (_, n) => [`q${n}`, { due: Date.now() + DAY, streak: 1 }]));
    for (let n = 0; n < 8; n++) quizLog[`q${n}`] = 0;
    for (let n = 8; n < 30; n++) quizLog[`q${n}`] = 1;
    for (let k = 0; k < 20; k++) {
      const ids = drawQuestions(bank, 10, { quizLog, quizDue: later }).map((x) => x.id);
      expect(new Set(ids).size).toBe(10);
      expect(ids.filter((id) => quizLog[id] === 0)).toHaveLength(5);
      expect(ids.filter((id) => quizLog[id] === undefined)).toHaveLength(5);
    }
  });

  it('never asks more than the bank holds, and varies the draw', () => {
    expect(drawQuestions(bank.slice(0, 3), 10, { quizLog: {}, quizDue: {} })).toHaveLength(3);
    const draws = new Set(Array.from({ length: 10 }, () => drawQuestions(bank, 10, { quizLog: {}, quizDue: {} }).map((x) => x.id).join()));
    expect(draws.size).toBeGreaterThan(1);
  });

  it('keeps the right answer when it shuffles the options', () => {
    for (let k = 0; k < 20; k++) {
      const s = shuffleOptions(q('x'));
      expect(s.options[s.answer]).toBe('c');
    }
  });

  it('finds the questions missed last time', () => {
    expect(missedIn(bank, { quizLog: { q1: 0, q2: 1 } }).map((x) => x.id)).toEqual(['q1']);
  });

  it('spaces out right answers and brings back a miss at once', () => {
    const now = new Date(2026, 4, 4, 21).getTime();
    let p = { quizLog: {}, quizDue: {} } as Parameters<typeof answerRecorded>[0];
    p = answerRecorded(p, 'q1', true, now);
    expect(p.quizDue.q1.due).toBe(dayStart(now, 1));
    expect(questionDue(p, 'q1', now)).toBe(false);
    expect(questionDue(p, 'q1', dayStart(now, 1))).toBe(true);
    // Answering again early does not rush it on.
    expect(answerRecorded(p, 'q1', true, now + 1).quizDue.q1).toEqual(p.quizDue.q1);
    p = answerRecorded(p, 'q1', true, now + DAY);
    expect(p.quizDue.q1.due).toBe(dayStart(now, 4));
    p = answerRecorded(p, 'q1', false, now + 4 * DAY);
    expect(questionDue(p, 'q1', now + 4 * DAY)).toBe(true);
    expect(p.quizDue.q1.streak).toBe(0);
  });

  it('puts due reviews ahead of new questions, up to half the round, missed ones first', () => {
    const now = 1_000 * DAY;
    const quizLog: Record<string, number> = { q0: 0 };
    const quizDue: Record<string, { due: number; streak: number }> = { q0: { due: now, streak: 0 } };
    for (let n = 1; n < 20; n++) {
      quizLog[`q${n}`] = 1;
      quizDue[`q${n}`] = { due: n < 10 ? now - n * DAY : now + n * DAY, streak: 2 };
    }
    expect(dueIn(bank, { quizLog, quizDue }, now).map((x) => x.id).slice(0, 3)).toEqual(['q0', 'q9', 'q8']);
    const ids = drawQuestions(bank, 10, { quizLog, quizDue }, now).map((x) => x.id);
    expect(ids).toContain('q0');
    expect(ids.filter((id) => questionDue({ quizLog, quizDue }, id, now))).toHaveLength(5);
    expect(ids.filter((id) => quizLog[id] === undefined)).toHaveLength(5);
  });
});
