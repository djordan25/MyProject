import { getTopic, type Topic } from '../content';
import { asks, isReturn, nextOpen, record, wasRight, type Answer, type Card, type CardOf } from './cards';
import { buildFeed, buildLesson, feedScore, withReturn } from './feed';
import { nextUp } from './nextUp';
import { ideaKey, ideasSeen, topicCleared } from './path';
import type { Audience } from './profile';
import { currentProgress, isDue, localDate, progress, questionDue, type Progress } from './progress';
import { store } from './store';
import { sealedIn } from './trackProgress';

/** A round of the feed, or of a lesson's own cards, under way. The feed's is kept on the device so that leaving it loses nothing. */
export interface Round {
  /** The local date it was made on. A new day starts a new round. */
  day: string;
  audience: Audience | null;
  /** The step of the path it leads up to, if it ends on one. */
  step: string;
  cards: Card[];
  answers: Record<string, Answer>;
  /** The card the learner is on. */
  at: number;
  /** The furthest card they have been on. */
  far?: number;
  /** Lessons cleared during the round. */
  cleared: string[];
  /** Lessons that had their seal when it was made. */
  had?: string[];
  /** Asked for after the day's own round was done. */
  extra?: boolean;
  /** One lesson's cards, not the day's. */
  lesson?: boolean;
}

const KEY = 'apologetics-feed';

/** Identifies the challenge or exam that comes next, so that a round asking for one already passed is not shown again. */
function stepKey(p: Progress, audience: Audience | null): string {
  const n = nextUp(p, audience);
  return n?.kind === 'boss' ? n.step.key : n?.kind === 'exam' ? `exam:${n.track.id}` : '';
}

const roundOf = (cards: Card[], audience: Audience | null, step: string, p: Progress, now: number): Round => ({ day: localDate(now), audience, step, cards, answers: {}, at: 0, cleared: [], had: sealedIn(p).map((t) => t.id) });

export const newRound = (audience: Audience | null, p: Progress = currentProgress(), now = Date.now()): Round => roundOf(buildFeed(p, audience, now), audience, stepKey(p, audience), p, now);

/** The next cards of one lesson. */
export const newLesson = (topic: Topic, p: Progress = currentProgress(), now = Date.now()): Round => ({ ...roundOf(buildLesson(p, topic, now), null, '', p, now), lesson: true });

/** Whether a saved record has all that the feed needs to show it. */
const isWhole = (r: Round | null): r is Round =>
  Boolean(r?.answers) && Array.isArray(r!.cleared) && Array.isArray(r!.cards) && r!.cards.every((c) => typeof c?.key === 'string' && typeof c.kind === 'string') && r!.at >= 0;

/** The round under way on this device, unless it is from another day or for someone else. A challenge or exam it ends on is gone once passed. */
export function savedRound(audience: Audience | null, now = Date.now()): Round | null {
  try {
    const r = JSON.parse(store.get(KEY) ?? 'null') as Round | null;
    if (!isWhole(r) || r.day !== localDate(now) || r.audience !== audience) return null;
    if (!r.step || r.step === stepKey(currentProgress(), audience)) return r;
    const cards = r.cards.filter((c) => c.kind !== 'step');
    return cards.length ? { ...r, step: '', cards, at: Math.min(r.at, cards.length) } : null;
  } catch {
    return null; // a damaged record: start again
  }
}

/**
 * The round without the cards ahead that have been dealt with elsewhere since it was made, in a lesson on the path or in
 * a round of practice: whatever was new then, or due, and is neither now. So what is done there counts for today.
 */
export function withoutDone(r: Round, p: Progress = currentProgress(), now = Date.now()): Round {
  const done = (c: Card): boolean => {
    if (c.kind === 'objection' || c.kind === 'recite') return !isDue(p, c.id, now);
    if ('section' in c) return Boolean(p.lessonsRead[c.topicId] || p.ideas[ideaKey(c.topicId, c.section)]);
    return 'id' in c && c.id !== undefined && p.quizLog[c.id] !== undefined && !questionDue(p, c.id, now);
  };
  const been = Math.max(r.at, r.far ?? 0);
  const cards = r.cards.filter((c, i) => i < been || r.answers[c.key] !== undefined || isReturn(c) || !done(c));
  return cards.length === r.cards.length ? r : { ...r, cards };
}

/** The round to show on opening the feed. */
export function openRound(audience: Audience | null, now = Date.now()): Round {
  const saved = savedRound(audience, now);
  return saved ? withoutDone(saved, currentProgress(), now) : newRound(audience, currentProgress(), now);
}

export const saveRound = (r: Round): void => store.set(KEY, JSON.stringify(r));
export const clearFeed = (): void => store.set(KEY, null);

/** Calls back when another tab of the website changes the round. Returns a function that stops it. */
export function onOtherTab(changed: () => void): () => void {
  const hear = (e: StorageEvent) => e.key === KEY && changed();
  window.addEventListener('storage', hear);
  return () => window.removeEventListener('storage', hear);
}

export const left = (r: Round): number => r.cards.filter((c) => asks(c) && r.answers[c.key] === undefined).length;
/** The cards behind the learner: those answered, and those read. */
export const behind = (r: Round): number[] => r.cards.flatMap((c, i) => ((asks(c) ? r.answers[c.key] !== undefined : i <= r.at) ? [i] : []));
/** The cards still ahead: those not answered, and those not yet read. */
export const ahead = (r: Round): Card[] => r.cards.filter((c, i) => (asks(c) ? r.answers[c.key] === undefined : i >= r.at));
export const firstLeft = (r: Round): number => r.cards.findIndex((c) => asks(c) && r.answers[c.key] === undefined);

/** The next card still to be answered or read after card `i`, or the end of the round. */
export function nextLeft(r: Round, i: number): number {
  const { ideas } = currentProgress();
  return nextOpen(r.cards.map((c) => (asks(c) ? r.answers[c.key] !== undefined : 'section' in c && Boolean(ideas[ideaKey(c.topicId, c.section)]))), i);
}
/** Where a card's button leads: from one just answered on to what is left, over any answered before it. From any other, to the one after it. */
export const nextFrom = (r: Round, i: number): number => (Object.keys(r.answers).at(-1) === r.cards[i].key ? nextLeft(r, i) : i + 1);
/** Cards answered right or called Solid, each counted once however often it came back. */
export const rightIn = (r: Round): number => {
  const right = r.cards.filter((c) => wasRight(c, r.answers[c.key]));
  return new Set(right.map((c) => (isReturn(c) ? c.key.slice(0, -1) : c.key))).size;
};

/**
 * Marks a lesson read once every part of it has been swiped through, and records its quiz once enough of its questions have
 * been asked. Called after anything that may have been the last of it, wherever that was done. True if it is cleared now.
 */
export function settle(topicId: string): boolean {
  const topic = getTopic(topicId);
  if (!topic) return false;
  const before = topicCleared(currentProgress(), topic);
  if (ideasSeen(currentProgress(), topic)) progress.markLessonRead(topicId); // which its seal needs, even if its quiz has cleared it already
  if (before) return false;
  const score = feedScore(currentProgress(), topic);
  if (score !== null) progress.recordQuiz(topicId, score);
  return topicCleared(currentProgress(), topic);
}

const settled = (r: Round, topicId: string): Round => (settle(topicId) ? { ...r, cleared: [...r.cleared, topicId] } : r);

/** Records one answer in the learner's progress and in the round, where a miss puts the card back a few places on. */
export function answerCard(r: Round, card: Card, a: Answer): Round {
  if (!asks(card) || r.answers[card.key] !== undefined) return r;
  record(card, a);
  let next: Round = { ...r, answers: { ...r.answers, [card.key]: a }, cards: withReturn(r.cards, card.key, a) };
  if ('topicId' in card && card.topicId) next = settled(next, card.topicId);
  if (!r.lesson && left(r) > 0 && left(next) === 0) progress.finishRound();
  return next;
}

const partOf = (r: Round, idea: CardOf<'idea'>) => r.cards.filter((x) => (x.kind === 'read' || x.kind === 'scripture') && x.topicId === idea.topicId && x.section === idea.section);

/** Moves to a card. A part of a lesson counts as read once all of its cards have been passed. */
export function moveTo(r: Round, at: number): Round {
  let next: Round = { ...r, at, far: Math.max(at, r.far ?? 0) };
  for (const c of r.cards.slice(0, at)) {
    if (c.kind !== 'idea' || partOf(r, c).some((x) => r.cards.indexOf(x) >= at) || currentProgress().ideas[ideaKey(c.topicId, c.section)]) continue;
    progress.meetIdea(ideaKey(c.topicId, c.section));
    next = settled(next, c.topicId);
  }
  return next;
}
