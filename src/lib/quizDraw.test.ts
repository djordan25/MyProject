import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from '../content';
import { drawQuestions, missedIn, shuffleOptions } from './quizDraw';

const q = (id: string): QuizQuestion => ({ id, question: id, options: ['a', 'b', 'c', 'd'], answer: 2, explanation: '' });
const bank = Array.from({ length: 40 }, (_, n) => q(`q${n}`));

describe('quiz draw', () => {
  it('asks missed questions first, up to half the round, then unseen ones before ones already known', () => {
    const quizLog: Record<string, number> = {};
    for (let n = 0; n < 8; n++) quizLog[`q${n}`] = 0;
    for (let n = 8; n < 30; n++) quizLog[`q${n}`] = 1;
    for (let k = 0; k < 20; k++) {
      const ids = drawQuestions(bank, 10, { quizLog }).map((x) => x.id);
      expect(new Set(ids).size).toBe(10);
      expect(ids.filter((id) => quizLog[id] === 0)).toHaveLength(5);
      expect(ids.filter((id) => quizLog[id] === undefined)).toHaveLength(5);
    }
  });

  it('never asks more than the bank holds, and varies the draw', () => {
    expect(drawQuestions(bank.slice(0, 3), 10, { quizLog: {} })).toHaveLength(3);
    const draws = new Set(Array.from({ length: 10 }, () => drawQuestions(bank, 10, { quizLog: {} }).map((x) => x.id).join()));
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
});
