import type { QuizQuestion } from '../content';
import { questionDue, type Progress } from './progress';
import { shuffle } from './shuffle';

/** A question with its options in random order and the answer index moved to match. */
export function shuffleOptions(q: QuizQuestion): QuizQuestion {
  const order = shuffle(q.options.map((_, i) => i));
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

/** Questions missed last time they were asked, from this bank. */
export const missedIn = (bank: readonly QuizQuestion[], p: Pick<Progress, 'quizLog'>): QuizQuestion[] =>
  bank.filter((q) => p.quizLog?.[q.id] === 0);

/** Questions (or recall items) answered before that are due again (every missed one is): missed ones, then those waiting longest. */
export function dueIn<T extends { id: string }>(bank: readonly T[], p: Pick<Progress, 'quizLog' | 'quizDue'>, now = Date.now()): T[] {
  const when = (q: T) => (p.quizLog?.[q.id] === 0 ? -Infinity : (p.quizDue?.[q.id]?.due ?? 0));
  return bank.filter((q) => questionDue(p, q.id, now)).sort((a, b) => when(a) - when(b));
}

/**
 * Draws `count` questions for one attempt, in random order. Reviews come first, up to half the round so an attempt
 * is never all repeats: missed questions, then right ones whose review date has come. Then questions never asked,
 * then the rest of the reviews, then questions not yet due (soonest first). Among equals the pick is random.
 */
export function drawQuestions<T extends { id: string }>(
  bank: readonly T[],
  count: number,
  p: Pick<Progress, 'quizLog' | 'quizDue'>,
  now = Date.now(),
): T[] {
  const log = p.quizLog ?? {};
  const missed = shuffle(bank.filter((q) => log[q.id] === 0));
  const due = dueIn(bank, p, now).filter((q) => log[q.id] === 1);
  const unseen = shuffle(bank.filter((q) => log[q.id] === undefined));
  const later = shuffle(bank)
    .filter((q) => log[q.id] === 1 && !questionDue(p, q.id, now))
    .sort((a, b) => (p.quizDue?.[a.id]?.due ?? 0) - (p.quizDue?.[b.id]?.due ?? 0));
  const n = Math.min(count, bank.length);
  const reviews = [...missed, ...due];
  const first = reviews.slice(0, Math.ceil(n / 2));
  // Reviews beyond the first half wait behind unseen questions, so new material keeps arriving.
  const ordered = [...first, ...unseen, ...reviews.slice(first.length), ...later];
  return shuffle(ordered.slice(0, n));
}
