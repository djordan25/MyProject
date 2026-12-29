import { ownTopics, type Topic, type Track } from '../content';
import { recallCard, wasRight, type Answer, type Card } from './cards';
import { trackPath, type StepState } from './path';
import { EXAM_PASS, type Progress } from './progress';
import { shuffleOptions } from './quizDraw';
import { onePerSection, recallItems, type RecallItem } from './recall';
import { shuffle } from './shuffle';
import { store } from './store';

/**
 * The end-of-track exam: questions from every lesson on the track's own path, two thirds multiple choice and one third
 * from memory. Nothing is graded until the end. Sub-tracks have their own path, so they have their own exam.
 */

/** Anything answered by picking one of four: quiz questions, and "name the passage" with the claim shown above. */
export interface ChoiceItem {
  kind: 'choice';
  id: string;
  question: string;
  claim?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export type ExamItem = { topicId: string } & (ChoiceItem | Extract<RecallItem, { kind: 'key' | 'order' }>);

export interface ExamAnswer {
  right: boolean;
  /** What was picked or typed, for the review at the end. Empty when skipped. */
  given: string;
}

/** Thirty questions, fewer on a track of one to three lessons, more only where there are over thirty lessons to cover. */
export const examLength = (lessons: number): number => Math.max(lessons, Math.min(30, Math.max(12, lessons * 8)));

const asChoice = (r: Extract<RecallItem, { kind: 'verse' }>): ChoiceItem => ({
  kind: 'choice',
  id: r.id,
  question: 'Which passage does the lesson cite for this point?',
  claim: r.keyLine,
  options: r.options,
  answer: r.answer,
  explanation: `The lesson cites ${r.options[r.answer]} for this point.`,
});

/** A fresh exam: questions shared evenly between the lessons, then put in random order. */
export function drawExam(topics: Topic[]): ExamItem[] {
  if (!topics.length) return [];
  const count = examLength(topics.length);
  const fromMemory = new Set(shuffle(Array.from({ length: count }, (_, i) => i)).slice(0, Math.round(count / 3)));
  const pools = shuffle(topics).map((t) => ({ id: t.id, quiz: shuffle(t.quiz), recall: onePerSection(shuffle(recallItems(t))) }));
  const items: ExamItem[] = [];
  for (let i = 0; i < count; i++) {
    const pool = pools[i % pools.length];
    const r = fromMemory.has(i) ? pool.recall.pop() : undefined;
    if (r) items.push({ topicId: pool.id, ...(r.kind === 'verse' ? asChoice(r) : r) });
    else {
      const q = pool.quiz.pop();
      if (q) items.push({ topicId: pool.id, kind: 'choice', ...shuffleOptions(q) });
    }
  }
  return shuffle(items);
}

/** An exam question as a card. */
export const examCard = (item: ExamItem): Card =>
  item.kind === 'choice'
    ? { key: `q:${item.id}`, kind: 'choice', id: item.id, topicId: item.topicId, question: item.question, claim: item.claim, options: item.options, answer: item.answer, why: item.explanation }
    : recallCard(item);

/** An answer as the exam keeps it. */
export const examAnswer = (card: Card, a: Answer): ExamAnswer => ({ right: wasRight(card, a), given: card.kind === 'choice' ? card.options[a as number] : card.kind === 'gap' ? String(a) : '' });

export interface ExamStatus {
  state: StepState;
  /** Best score so far, 0..1. */
  best: number;
  /** Steps of the path still to clear before it opens. */
  left: number;
}

/** The exam opens when every step of the track is cleared, and stays open once it has been taken. */
export function examStatus(p: Progress, track: Track): ExamStatus {
  const best = p.exams?.[track.id];
  const left = trackPath(p, track).flat().filter((s) => s.state !== 'cleared').length;
  return { state: (best ?? 0) >= EXAM_PASS ? 'cleared' : best !== undefined || left === 0 ? 'open' : 'locked', best: best ?? 0, left };
}

export const examLessons = (track: Track): Topic[] => ownTopics(track);

/** An exam under way, kept on the device so that closing the app does not lose it. */
export interface Attempt {
  items: ExamItem[];
  answers: ExamAnswer[];
}

const EXAM_KEY = 'apologetics-exam-';
const key = (trackId: string) => EXAM_KEY + trackId;

/** Forgets every exam under way, when the progress it belongs to is reset or replaced. */
export const clearAttempts = (): void => store.keys().filter((k) => k.startsWith(EXAM_KEY)).forEach((k) => store.set(k, null));

export function loadAttempt(trackId: string): Attempt | null {
  try {
    const a = JSON.parse(store.get(key(trackId)) ?? 'null') as Attempt | null;
    return a && Array.isArray(a.items) && Array.isArray(a.answers) && a.answers.length < a.items.length ? a : null;
  } catch {
    return null;
  }
}

/** What stands before the exam, what it holds, or how it went. */
export function examNote(p: Progress, track: Track): string {
  const { state, best, left } = examStatus(p, track);
  if (state === 'locked') return `${left} step${left === 1 ? '' : 's'} to go`;
  const begun = loadAttempt(track.id);
  if (begun) return `In progress · ${begun.answers.length} of ${begun.items.length} answered`;
  const score = `best ${Math.round(best * 100)}%`;
  return state === 'cleared' ? `Passed · ${score}` : `${examLength(examLessons(track).length)} questions, drawn from every lesson${best ? ` · ${score}` : ''}`;
}

/** Saves the attempt, or clears it when given null. */
export function saveAttempt(trackId: string, attempt: Attempt | null) {
  store.set(key(trackId), attempt && JSON.stringify(attempt));
}
