import type { Objection, QuizQuestion, Topic } from '../content';
import type { Progress } from './progress';
import { dueObjections } from './due';
import { dueIn } from './quizDraw';
import { dueRecall, type RecallItem } from './recall';

/** One round of a review backlog. */
export interface Session {
  drills: { objection: Objection; topic: Topic }[];
  recall: RecallItem[];
  quiz: QuizQuestion[];
}

/** The most of each kind in one round. */
export const DUE_ROUND = { objections: 5, recall: 5, quiz: 10 };

/** One round of a review backlog: only what is due in these topics, with nothing new. */
export const buildDueSession = (topics: Topic[], p: Progress, now = Date.now()): Session => ({
  drills: dueObjections(topics, p, now).slice(0, DUE_ROUND.objections),
  recall: dueRecall(topics, p, now).slice(0, DUE_ROUND.recall),
  quiz: dueIn(topics.flatMap((t) => t.quiz), p, now).slice(0, DUE_ROUND.quiz),
});
