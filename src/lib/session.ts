import type { Objection, QuizQuestion, Topic } from '../content';
import { orderedTopics, type Audience } from './profile';
import { isDue, type Progress } from './progress';
import { lockedTopicIds } from './path';
import { verseId } from './verses';
import { drawQuestions, dueIn } from './quizDraw';
import { dueObjections } from './due';
import { dueRecall, type RecallItem } from './recall';

export interface SessionDrill {
  objection: Objection;
  topic: Topic;
  kind: 'review' | 'new' | 'refresh';
}

export interface Session {
  drills: SessionDrill[];
  quiz: QuizQuestion[];
  /** How many of the quiz questions are reviews that had come due. */
  quizReviews: number;
  /** Recall items ("From memory") that had come due. */
  recall: RecallItem[];
  minutes: number;
  /** A saved memory verse that is due, if any. */
  verse: string | null;
}

/** How many things in a session were practiced before and are due again. */
export const reviewsIn = (s: Session): number => s.drills.filter((d) => d.kind === 'review').length + s.quizReviews + s.recall.length;

const MAX_REVIEWS = 3;
const QUIZ = 2;
const QUIZ_REVIEWS = 5;
const RECALL_REVIEWS = 3;

const minutesFor = (drills: SessionDrill[], recall: RecallItem[], quiz: QuizQuestion[]): number =>
  drills.reduce((m, d) => m + (d.kind === 'new' ? 2 : 1), 0) + Math.ceil((quiz.length + recall.length) / 2);

/** One round of a review backlog: only what is due in these topics, with nothing new. */
export const DUE_ROUND = { objections: 5, recall: 5, quiz: 10 };

export function buildDueSession(topics: Topic[], p: Progress, now = Date.now()): Session {
  const drills = dueObjections(topics, p, now).slice(0, DUE_ROUND.objections).map((d): SessionDrill => ({ ...d, kind: 'review' }));
  const recall = dueRecall(topics, p, now).slice(0, DUE_ROUND.recall);
  const quiz = dueIn(topics.flatMap((t) => t.quiz), p, now).slice(0, DUE_ROUND.quiz);
  return { drills, recall, quiz, quizReviews: quiz.length, verse: null, minutes: minutesFor(drills, recall, quiz) };
}

/**
 * Today's practice: up to three due reviews (oldest first), one new objection, up to three recall items that are due, then the quiz: up to five questions
 * from any lesson that are due again, topped up to at least two with questions on the same topics as the objections.
 */
export function buildSession(p: Progress, audience: Audience | null = null, now = Date.now()): Session {
  const ordered = orderedTopics(audience);
  const all = ordered.flatMap((topic) => topic.objections.map((objection) => ({ objection, topic })));

  const due = dueObjections(ordered, p, now)
    .slice(0, MAX_REVIEWS)
    .map((d): SessionDrill => ({ ...d, kind: 'review' }));

  // New material comes only from topics that are open on the path.
  const locked = lockedTopicIds(p, audience);
  const fresh = all.find(({ objection, topic }) => !p.drills[objection.id] && !locked.has(topic.id));
  const drills: SessionDrill[] = [...due, ...(fresh ? [{ ...fresh, kind: 'new' as const }] : [])];

  // Everything practiced and nothing due: refresh the two that are due soonest.
  if (!drills.length) {
    drills.push(
      ...all
        .sort((a, b) => (p.review[a.objection.id]?.due ?? 0) - (p.review[b.objection.id]?.due ?? 0))
        .slice(0, 2)
        .map((d): SessionDrill => ({ ...d, kind: 'refresh' })),
    );
  }

  const topicIds = new Set(drills.map((d) => d.topic.id));
  const reviews = dueIn(ordered.flatMap((t) => t.quiz), p, now).slice(0, QUIZ_REVIEWS);
  const asked = new Set(reviews.map((q) => q.id));
  const pool = ordered.filter((t) => topicIds.has(t.id)).flatMap((t) => t.quiz).filter((q) => !asked.has(q.id));
  const quiz = [...reviews, ...drawQuestions(pool, Math.max(0, QUIZ - reviews.length), p, now)];

  const recall = dueRecall(ordered, p, now).slice(0, RECALL_REVIEWS);

  // The saved verse that has waited longest, if one is due.
  const verse =
    (p.verses ?? [])
      .filter((r) => isDue(p, verseId(r), now))
      .sort((a, b) => (p.review[verseId(a)]?.due ?? 0) - (p.review[verseId(b)]?.due ?? 0))[0] ?? null;

  return { drills, quiz, quizReviews: reviews.length, recall, verse, minutes: minutesFor(drills, recall, quiz) + (verse ? 1 : 0) };
}
