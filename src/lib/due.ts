import { ownTopics, subtracksOf, topLevelTracks, type Objection, type QuizQuestion, type Topic, type Track } from '../content';
import { isGone } from './memory';
import { isDue, type Progress } from './progress';
import { dueIn } from './quizDraw';
import { dueRecallItems, type RecallItem } from './recall';
import { verseId } from './verses';

/** An objection to practice, with the lesson it comes from. */
export interface Drill {
  objection: Objection;
  topic: Topic;
}

/** Every objection in these lessons. */
export const objectionsIn = (topics: readonly Topic[]): Drill[] => topics.flatMap((topic) => topic.objections.map((objection) => ({ objection, topic })));

/** Everything practiced before that is due again. Items never tried are not due: they wait on the path. */
export interface Due {
  objections: Drill[];
  recall: RecallItem[];
  quiz: QuizQuestion[];
}

/** Objections practiced before that are due again, those waiting longest first. */
export const dueObjections = (topics: readonly Topic[], p: Progress, now = Date.now()): Drill[] =>
  objectionsIn(topics)
    .filter(({ objection }) => p.drills[objection.id] && isDue(p, objection.id, now))
    .sort((a, b) => (p.review[a.objection.id]?.due ?? 0) - (p.review[b.objection.id]?.due ?? 0));

/** Passages being memorized that are due, those waiting longest first. They belong to no track. */
export const dueVerses = (p: Progress, now = Date.now()): string[] =>
  p.verses.filter((r) => isDue(p, verseId(r), now) && !isGone(r)).sort((a, b) => (p.review[verseId(a)]?.due ?? 0) - (p.review[verseId(b)]?.due ?? 0));

export const dueItems = (topics: Topic[], p: Progress, now = Date.now()): Due => ({
  objections: dueObjections(topics, p, now),
  recall: dueRecallItems(topics, p, now),
  quiz: dueIn(topics.flatMap((t) => t.quiz), p, now),
});

export const dueTotal = (d: Due): number => d.objections.length + d.recall.length + d.quiz.length;

/** The tracks and sub-tracks with something due. A sub-track's items are counted under it, not under its parent. */
export const dueByTrack = (p: Progress, now = Date.now()): { track: Track; due: Due }[] =>
  topLevelTracks
    .flatMap((t) => [t, ...subtracksOf(t)])
    .map((track) => ({ track, due: dueItems(ownTopics(track), p, now) }))
    .filter(({ due }) => dueTotal(due) > 0);

const plural = (n: number, one: string, many: string) => (n ? [`${n} ${n === 1 ? one : many}`] : []);

/** "3 objections · 2 from memory · 5 quiz questions · 1 passage", leaving out what is not due. */
export const dueLabel = (d: Due, verses = 0): string =>
  [
    ...plural(d.objections.length, 'objection', 'objections'),
    ...plural(d.recall.length, 'from memory', 'from memory'),
    ...plural(d.quiz.length, 'quiz question', 'quiz questions'),
    ...plural(verses, 'passage', 'passages'),
  ].join(' · ');
