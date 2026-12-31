import { topics, trackForTopic, type QuizQuestion, type Topic } from '../content';
import { ARGUMENTS, TIMELINE, type Argument, type TimelineEvent } from '../content/games';
import { GAME_ONLY } from '../content/maps';
import {
  buildCard, conversationCards, datesCard, eventKey, judgeCard, objectionCard, placeCard, placeKey, quizCard, recallCard, replyCard, replyKey, rootOf, stepKey, type Card,
} from './cards';
import { dueObjections, objectionsIn, type Drill } from './due';
import { argumentsOf, ask, chainOf, drawHand, exchangesOf, gapQuestion, HAND } from './games';
import { factOf, mapQuestion, placesIn } from './mapGame';
import { topicStarted } from './path';
import { isDue, type Progress } from './progress';
import { drawQuestions, dueIn } from './quizDraw';
import { onePerSection, recallRound } from './recall';
import type { Session } from './session';
import { shuffle } from './shuffle';

/**
 * What each round asks. Rounds rehearse what has been met, so they draw only on the lessons the learner has begun. A game
 * that asks about one kind of thing stays closed until those lessons hold enough of it. `scope` is always the lessons
 * to choose from in the order this learner meets them.
 */

/** The lessons in this scope that the learner has begun, or its first one when there are none yet. */
export function begunIn(scope: Topic[], p: Progress): Topic[] {
  const begun = scope.filter((t) => topicStarted(p, t));
  return begun.length ? begun : scope.slice(0, 1);
}

/**
 * Things for a game's round of `count`, the ones to ask first at the front: what was missed last time, then what was
 * never asked, then what was asked longest ago. What was missed leads no more than half the round, so that it is never
 * all repeats. `idOf` gives the name each was remembered by.
 */
export function inTurn<T>(xs: readonly T[], count: number, idOf: (x: T) => string, { played }: Pick<Progress, 'played'>): T[] {
  const mixed = shuffle(xs);
  const missed = mixed.filter((x) => played[idOf(x)]?.right === false);
  const first = missed.slice(0, Math.ceil(count / 2));
  const known = mixed.filter((x) => played[idOf(x)] && !first.includes(x)).sort((a, b) => played[idOf(a)].at - played[idOf(b)].at);
  return [...first, ...mixed.filter((x) => !played[idOf(x)]), ...known];
}

/** What to say of a score: everything right, most of it, or less. */
export const praise = <T>(share: number, [all, most, fewer]: readonly [T, T, T]): T => (share === 1 ? all : share >= 0.7 ? most : fewer);

/* ---------- Games ---------- */

const claimsOf = (t: Topic): Argument[] => ARGUMENTS.filter((a) => a.topicId === t.id);
const eventsOf = (t: Topic): TimelineEvent[] => TIMELINE.filter((e) => e.topicId === t.id || e.also?.includes(t.id));
/** Each place on a lesson's map, to be asked for by its mark, if the lesson shows the map, and by what the lesson says happened there. */
const mappedIn = ({ id: topicId }: Topic) =>
  placesIn(topicId).flatMap((place) =>
    [false, true].filter((told) => (told ? factOf(topicId, place) : !GAME_ONLY.includes(topicId))).map((told) => ({ topicId, place, told })));

/** The events these lessons date, each once. */
const datedIn = (ts: Topic[]): TimelineEvent[] => [...new Set(ts.flatMap(eventsOf))];

/** The games that ask about one kind of thing, which not every lesson has. */
export type GameId = 'sort' | 'build' | 'map' | 'timeline';

/** Whether these lessons hold enough for a round of each game. */
const ENOUGH: Record<GameId, (lessons: Topic[]) => boolean> = {
  sort: (ts) => ts.flatMap(claimsOf).length >= 5,
  build: (ts) => argumentsOf(ts).length >= 3,
  map: (ts) => new Set(ts.flatMap(mappedIn).map((x) => x.place.name)).size >= 5,
  timeline: (ts) => drawHand(datedIn(ts)).length === HAND,
};

/** How many more lessons of this scope the learner has to begin before a game can be played on what they have met: 0 when it is open. */
export function lessonsUntil(game: GameId, scope: Topic[], p: Progress): number {
  const met = scope.filter((t) => topicStarted(p, t));
  const ahead = scope.filter((t) => !met.includes(t));
  for (let n = 0; n <= ahead.length; n++) if (ENOUGH[game]([...met, ...ahead.slice(0, n)])) return n;
  return ahead.length;
}

/** When a closed game opens, in words. */
export const opensIn = (lessons: number): string => (lessons === 1 ? 'Opens with your next lesson' : `Opens in ${lessons} lessons`);

/** The lessons begun, where they hold enough for a round of this game. */
const lessonsFor = (game: GameId, scope: Topic[], p: Progress): Topic[] => (lessonsUntil(game, scope, p) ? [] : scope.filter((t) => topicStarted(p, t)));

/** Arguments to judge. They are scheduled for review like quiz questions, and drawn like them. */
export const sortRound = (scope: Topic[], p: Progress): Card[] => drawQuestions(lessonsFor('sort', scope, p).flatMap(claimsOf), 8, p).map(judgeCard);

/** Up to six arguments, each with one step missing: a step missed before, or else one not yet asked for. */
export function buildRound(scope: Topic[], p: Progress): Card[] {
  const all = argumentsOf(topics);
  const steps = argumentsOf(lessonsFor('build', scope, p)).flatMap((argument) => argument.steps.map((_, gap) => ({ argument, gap })));
  const drawn = firstOf(6, ({ argument: a }) => `${a.topic.id}:${a.heading}`, inTurn(steps, 6, (s) => stepKey(s.argument, s.gap), p));
  return shuffle(drawn).map(({ argument: a, gap }) => buildCard(gapQuestion(a, all, 4, (b) => trackForTopic(b.topic.id) === trackForTopic(a.topic.id), gap)));
}

/** Up to eight places from the lessons' maps. One that several lessons name is asked about once. */
export const mapRound = (scope: Topic[], p: Progress): Card[] =>
  shuffle(firstOf(8, (x) => x.place.name, inTurn(lessonsFor('map', scope, p).flatMap(mappedIn), 8, (x) => placeKey(x.place, x.told ? x.topicId : undefined), p))).map((x) =>
    placeCard(mapQuestion(x.topicId, x.place, x.told)));

/** Up to three hands of events, none dealt twice. */
export function timelineRound(scope: Topic[], p: Progress): Card[] {
  const events = datedIn(lessonsFor('timeline', scope, p));
  const count = HAND * Math.min(3, Math.floor(events.length / HAND));
  const ranked = inTurn(events, count, eventKey, p);
  // Those to be asked now are mixed first, so that what was missed together is not all dealt together again.
  let pool = [...shuffle(ranked.slice(0, count)), ...ranked.slice(count)];
  const hands: TimelineEvent[][] = [];
  while (hands.length < 3) {
    const hand = drawHand(pool);
    if (hand.length < HAND) break;
    hands.push(hand);
    pool = pool.filter((e) => !hand.includes(e));
  }
  return hands.map(datesCard);
}

/** Three objections from one lesson, each followed as far as the conversation goes, by way of what was missed or has not been asked. */
export function volleyRound(topic: Topic, p: Pick<Progress, 'played'>): Card[] {
  const pool = exchangesOf(topic);
  const ranked = inTurn(pool, 3, replyKey, p).map((e) => e.id);
  const via = firstOf(3, rootOf, ranked);
  return via
    .flatMap((goal) => {
      // At each turn, the comeback that leads to the goal, or past it the one to ask first.
      const rank = (id: string) => (goal === id || goal.startsWith(`${id}.`) ? -1 : ranked.indexOf(id));
      const pick = (ids: string[]) => ids.indexOf([...ids].sort((a, b) => rank(a) - rank(b))[0]);
      return chainOf(topic.objections.find((o) => o.id === rootOf(goal))!, topic, pick);
    })
    .map((e) => replyCard(ask(e, pool, 3)));
}

/** The lesson for a volley when none is chosen: one not yet played, or else the one left longest. */
export function volleyLesson(lessons: Topic[], { played }: Pick<Progress, 'played'>): Topic {
  const last = (t: Topic) => Math.max(0, ...exchangesOf(t).map((e) => played[replyKey(e)]?.at ?? 0));
  const when = new Map(lessons.map((t) => [t, last(t)]));
  return shuffle(lessons).sort((a, b) => when.get(a)! - when.get(b)!)[0];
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
