import { topics, trackForTopic, type QuizQuestion, type Topic } from '../content';
import { ARGUMENTS, TIMELINE, type TimelineEvent } from '../content/games';
import { buildCard, conversationCards, datesCard, judgeCard, objectionCard, placeCard, quizCard, recallCard, replyCard, type Card } from './cards';
import { dueObjections, objectionsIn, type Drill } from './due';
import { argumentsOf, ask, chainOf, drawHand, exchangesOf, gapQuestion, HAND } from './games';
import { mapQuestion, placesIn } from './mapGame';
import { topicStarted } from './path';
import { isDue, type Progress } from './progress';
import { drawQuestions, dueIn } from './quizDraw';
import { onePerSection, recallRound } from './recall';
import type { Session } from './session';
import { shuffle } from './shuffle';

/**
 * What each round asks. Rounds rehearse what has been met: they draw on the lessons the learner has begun, and only
 * where those hold too little do the next lessons on the path make up the difference. `scope` is always the lessons to
 * choose from in the order this learner meets them.
 */

/** The lessons in this scope that the learner has begun, or its first one when there are none yet. */
export function begunIn(scope: Topic[], p: Progress): Topic[] {
  const begun = scope.filter((t) => topicStarted(p, t));
  return begun.length ? begun : scope.slice(0, 1);
}

/** Up to `most` things at random from the lessons begun, no two the same. If that is fewer than `least`, the next lessons fill it, nearest first. */
export function draw<T>(scope: Topic[], p: Progress, from: (t: Topic) => T[], most: number, least: number, idOf: (x: T) => string): T[] {
  const out = new Map<string, T>();
  const take = (xs: T[], upTo: number) => {
    for (const x of shuffle(xs)) if (out.size < upTo && !out.has(idOf(x))) out.set(idOf(x), x);
  };
  take(scope.filter((t) => topicStarted(p, t)).flatMap(from), most);
  for (const t of scope) if (out.size < least && !topicStarted(p, t)) take(from(t), least);
  return shuffle([...out.values()]);
}

/** What to say of a score: everything right, most of it, or less. */
export const praise = <T>(share: number, [all, most, fewer]: readonly [T, T, T]): T => (share === 1 ? all : share >= 0.7 ? most : fewer);

/* ---------- Games ---------- */

export const sortRound = (scope: Topic[], p: Progress): Card[] => draw(scope, p, (t) => ARGUMENTS.filter((a) => a.topicId === t.id), 8, 5, (a) => a.id).map(judgeCard);

export function buildRound(scope: Topic[], p: Progress): Card[] {
  const all = argumentsOf(topics);
  const mine = draw(scope, p, (t) => all.filter((a) => a.topic.id === t.id), 6, 4, (a) => `${a.topic.id}:${a.heading}`);
  return mine.map((a) => buildCard(gapQuestion(a, all, 4, (b) => trackForTopic(b.topic.id) === trackForTopic(a.topic.id))));
}

export const mapRound = (scope: Topic[], p: Progress): Card[] =>
  draw(scope, p, (t) => placesIn(t.id).map((place) => ({ place, topicId: t.id })), 8, 5, (x) => x.place.name).map((x) => placeCard(mapQuestion(x.topicId, x.place)));

/** Up to three hands of events, none dealt twice, and always at least one. */
export function timelineRound(scope: Topic[], p: Progress): Card[] {
  const of = (t: Topic) => TIMELINE.filter((e) => e.topicId === t.id);
  let pool = scope.filter((t) => topicStarted(p, t)).flatMap(of);
  const hands: TimelineEvent[][] = [];
  const deal = () => {
    const hand = drawHand(pool);
    if (hand.length < HAND) return false;
    hands.push(hand);
    pool = pool.filter((e) => !hand.includes(e));
    return true;
  };
  while (hands.length < 3 && deal());
  for (const t of scope) {
    if (hands.length) break;
    if (topicStarted(p, t)) continue;
    pool.push(...of(t));
    deal();
  }
  return hands.map(datesCard);
}

/** Three objections from one lesson, each followed as far as the conversation goes. */
export function volleyRound(topic: Topic): Card[] {
  const pool = exchangesOf(topic);
  return shuffle(topic.objections).slice(0, 3).flatMap((o) => chainOf(o, topic)).map((e) => replyCard(ask(e, pool, 3)));
}

/** Ten turns from a whole section in random order, so each comeback says what it answers. */
export function challengeRound(section: Topic[]): Card[] {
  const pool = section.flatMap(exchangesOf);
  return shuffle(pool).slice(0, 10).map((e) => replyCard(ask(e, pool, 4), true));
}

const BASE = 10;
const TIME_BONUS = 5;
/** A volley's score so far: every right reply in a row adds a quarter to the next one's worth, up to double, and time left on the clock adds up to half. */
export function volleyScore(turns: readonly { right: boolean; left: number }[]): { score: number; combo: number; best: number } {
  let score = 0;
  let combo = 0;
  let best = 0;
  for (const t of turns) {
    if (t.right) score += Math.round((BASE + TIME_BONUS * t.left) * Math.min(2, 1 + combo * 0.25));
    combo = t.right ? combo + 1 : 0;
    best = Math.max(best, combo);
  }
  return { score, combo, best };
}

/* ---------- Practice and reviews ---------- */

export const quizRound = (bank: readonly QuizQuestion[], count: number, p: Progress): Card[] => drawQuestions(bank, count, p).map(quizCard);

export const memoryRound = (lessons: Topic[], count: number, p: Progress): Card[] => recallRound(lessons, p, count).map(recallCard);

/**
 * Objections for a round of practice. As in a quiz, what is due comes first but fills no more than half the round, then
 * what has never been answered, then the rest, those due soonest first.
 */
export function drawObjections(pool: Drill[], count: number, p: Progress, now = Date.now()): Drill[] {
  const when = ({ objection: o }: Drill) => p.review[o.id]?.due ?? 0;
  const fresh = shuffle(pool.filter((d) => !p.drills[d.objection.id]));
  const seen = shuffle(pool.filter((d) => p.drills[d.objection.id])).sort((a, b) => when(a) - when(b));
  const due = seen.filter((d) => isDue(p, d.objection.id, now));
  const first = due.slice(0, Math.ceil(count / 2));
  return shuffle([...first, ...fresh, ...seen.filter((d) => !first.includes(d))].slice(0, count));
}

/** Their cards, either as conversations with the comebacks that follow or each on its own. */
export const drillCards = (drills: Drill[], comebacks: boolean): Card[] => drills.flatMap(({ objection, topic }) => (comebacks ? conversationCards(objection, topic) : [objectionCard(objection, topic)]));

/** The first `count` of these, no two the same. */
function firstOf<T>(count: number, idOf: (x: T) => string, xs: T[]): T[] {
  const ids = xs.map(idOf);
  return xs.filter((_, i) => ids.indexOf(ids[i]) === i).slice(0, count);
}

/** What a mixed round holds. Where the lessons begun have too little of the rest, more quiz questions make up the number. */
const MIXED = { all: 10, objections: 3, recall: 2, judge: 1 };

/**
 * Ten cards of every kind from the lessons begun: what is due for review, then what has never been answered, then the
 * rest. An objection opens the round, `opening` if one is named, and the others are spaced through it.
 */
export function mixedRound(scope: Topic[], p: Progress, opening?: string, now = Date.now()): Card[] {
  const lessons = begunIn(scope, p);
  const pool = objectionsIn(lessons);
  const drills = firstOf(MIXED.objections, (d) => d.objection.id, [
    ...pool.filter((d) => d.objection.id === opening), ...dueObjections(lessons, p, now), ...drawObjections(pool, MIXED.objections, p, now),
  ]);
  const judged = ARGUMENTS.filter((a) => lessons.some((t) => t.id === a.topicId));
  const quick = [
    ...onePerSection(recallRound(lessons, p, Infinity, now)).slice(0, MIXED.recall).map(recallCard),
    ...firstOf(MIXED.judge, (a) => a.id, [...dueIn(judged, p, now), ...shuffle(judged.filter((a) => p.quizLog[a.id] === undefined))]).map(judgeCard),
  ];
  const bank = lessons.flatMap((t) => t.quiz);
  const room = MIXED.all - drills.length - quick.length;
  const rest = shuffle([...quick, ...firstOf(room, (q) => q.id, [...dueIn(bank, p, now), ...drawQuestions(bank, room, p, now)]).map(quizCard)]);
  const apart = Math.ceil(rest.length / drills.length);
  return drills.flatMap((d) => [objectionCard(d.objection, d.topic), ...rest.splice(0, apart)]);
}

export const dueCards = ({ drills, recall, quiz }: Session): Card[] => [...drillCards(drills, false), ...recall.map(recallCard), ...quiz.map(quizCard)];
