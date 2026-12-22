import { ownTopics, type Topic, type Track } from '../content';
import { trackPath, type StepState } from './path';
import { EXAM_PASS, type Progress } from './progress';
import { shuffleOptions } from './quizDraw';
import { recallItems, type RecallItem } from './recall';
import { shuffle } from './shuffle';

/**
 * The end-of-track exam: questions from every lesson on the track's own path, two thirds multiple choice and one third
 * from memory. Nothing is marked until the end. Sub-tracks have their own path, so they have their own exam.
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

/** One recall item per section at most: "name the passage" prints the key line that "fill the gap" asks for. */
function recallPool(topic: Topic): RecallItem[] {
  const seen = new Set<string>();
  return shuffle(recallItems(topic)).filter((r) => {
    const section = r.id.replace(/:[^:]*$/, '');
    if (seen.has(section)) return false;
    seen.add(section);
    return true;
  });
}

/** A fresh exam: questions shared evenly between the lessons, then put in random order. */
export function drawExam(topics: Topic[]): ExamItem[] {
  if (!topics.length) return [];
  const count = examLength(topics.length);
  const fromMemory = new Set(shuffle(Array.from({ length: count }, (_, i) => i)).slice(0, Math.round(count / 3)));
  const pools = shuffle(topics).map((t) => ({ id: t.id, quiz: shuffle(t.quiz), recall: recallPool(t) }));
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

export interface ExamStatus {
  state: StepState;
  /** Best score so far, 0..1. */
  best: number;
  /** Steps of the path still to clear before it opens. */
  left: number;
}

/** The exam opens when every step of the track is cleared, and stays open once it has been sat. */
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

const key = (trackId: string) => `apologetics-exam-${trackId}`;

export function loadAttempt(trackId: string): Attempt | null {
  try {
    const a = JSON.parse(localStorage.getItem(key(trackId)) ?? 'null') as Attempt | null;
    return a && Array.isArray(a.items) && Array.isArray(a.answers) && a.answers.length < a.items.length ? a : null;
  } catch {
    return null;
  }
}

/** Saves the attempt, or clears it when given null. */
export function saveAttempt(trackId: string, attempt: Attempt | null) {
  try {
    if (attempt) localStorage.setItem(key(trackId), JSON.stringify(attempt));
    else localStorage.removeItem(key(trackId));
  } catch {
    /* storage unavailable: the exam still runs, it just cannot be resumed */
  }
}
