import type { QuizQuestion } from '../content';
import type { Progress } from './progress';
import { shuffle } from './shuffle';

/** A question with its options in random order and the answer index moved to match. */
export function shuffleOptions(q: QuizQuestion): QuizQuestion {
  const order = shuffle(q.options.map((_, i) => i));
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

/** Questions missed last time they were asked, from this bank. */
export const missedIn = (bank: readonly QuizQuestion[], p: Pick<Progress, 'quizLog'>): QuizQuestion[] =>
  bank.filter((q) => p.quizLog?.[q.id] === 0);

/**
 * Draws `count` questions for one attempt, in random order. Questions missed last time come first (up to half the
 * round, so an attempt is never all repeats), then ones never asked, then the rest; within each group the pick is random.
 */
export function drawQuestions(bank: readonly QuizQuestion[], count: number, p: Pick<Progress, 'quizLog'>): QuizQuestion[] {
  const log = p.quizLog ?? {};
  const missed = shuffle(bank.filter((q) => log[q.id] === 0));
  const unseen = shuffle(bank.filter((q) => log[q.id] === undefined));
  const known = shuffle(bank.filter((q) => log[q.id] === 1));
  const n = Math.min(count, bank.length);
  const first = missed.slice(0, Math.ceil(n / 2));
  // Missed questions beyond the first half wait behind unseen ones, so new material keeps arriving.
  const ordered = [...first, ...unseen, ...known, ...missed.slice(first.length)];
  return shuffle(ordered.slice(0, n));
}
