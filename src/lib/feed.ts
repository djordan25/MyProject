import { getTopic, type QuizQuestion, type Topic } from '../content';
import { ARGUMENTS } from '../content/games';
import { VERSE_GAPS } from '../content/verseGaps';
import { asks, comebackCard, gapId, isRated, isReturn, judgeCard, objectionCard, quizCard, recallCard, reciteCard, returned, verseCard, wasRight, type Answer, type Card } from './cards';
import { dueObjections, dueVerses } from './due';
import { essentialsOf } from './essentials';
import { sectionChecks } from './lessonSteps';
import { nextUp, type NextUp } from './nextUp';
import { ideaKey, topicCleared, topicStarted } from './path';
import { orderedTopics, type Audience } from './profile';
import { SEAL_QUIZ, type Progress } from './progress';
import { drawQuestions, dueIn } from './quizDraw';
import { dueRecallItems, recallItems, type RecallItem } from './recall';
import { shuffle } from './shuffle';

/**
 * Today's feed: one round of full-screen cards. It follows the guided path, so new cards come only from the lesson the
 * learner has reached, mixed with earlier ones that are due again. Every answer goes into the same record as the
 * lessons, quizzes and rounds of practice, so swiping moves a learner along the path.
 */

/** The most cards in a round, before any that come back after a miss. */
export const ROUND = 18;
/** The most of them that ask something, which is what limits a round with nothing to read in it. */
export const ASKING = 12;
/** Parts of lessons read in a round. */
export const PARTS = 2;
/**
 * Reviews in a round. A few on most days, and up to three in four of its questions while many are waiting: a lesson gives
 * thirty things to remember, each to be asked again half a dozen times, so with only a few a day they would pile up faster
 * than they are asked. The rest is left for an objection with its comeback, and a part of the lesson with its question.
 */
export const REVIEWS = { few: 4, most: 9 };
/** The days it would take to go through all that is waiting, if no more came due. */
const SPREAD = 4;
/** How many cards later a missed one returns. */
const RETURN_AFTER = 4;
/** Different questions a lesson must have been asked before the feed can clear it: as many as its quiz asks. */
export const ENOUGH_ASKED = 10;

/* ---------- Making cards ---------- */

const GAPS = VERSE_GAPS.map((g) => ({ ...g, id: gapId(g) }));

/** The essentials of one part of a lesson, to be read straight after its idea. */
export const readingCards = (topic: Topic, section: number): Card[] =>
  essentialsOf(topic, section).map((e, i, all) => {
    const at = { key: `r:${topic.id}:${section}:${i}`, topicId: topic.id, section, title: topic.lesson[section].heading, n: i + 1, of: all.length };
    return 'text' in e ? { ...at, kind: 'read', ...e } : { ...at, kind: 'scripture', ...e };
  });

/** Questions that lean on having the lesson in front of you, which a card on its own cannot assume. */
const LEANS_ON_LESSON = /\b(lesson|example|illustration|story|analogy|above|map|chart|timeline)\b/i;

/** Whether a quiz question makes sense by itself and fits on a phone's screen. */
export const standsAlone = (q: QuizQuestion): boolean =>
  !LEANS_ON_LESSON.test(`${q.question} ${q.options.join(' ')}`) && q.question.length <= 160 && q.options.join('').length <= 300;

const answerWords = (text: string): Set<string> => new Set(text.toLowerCase().match(/[a-z’]{4,}|\d{2,}/g) ?? []);

/** Whether the cards of a part say what a question about it asks for: at least half the words of the right answer are on them. */
export function answered(q: QuizQuestion, topic: Topic, section: number): boolean {
  const s = topic.lesson[section];
  const said = answerWords([s.heading, s.keyLine, ...essentialsOf(topic, section).map((e) => ('text' in e ? e.text : 'quote' in e ? `${e.quote} ${e.cite}` : e.ref))].join(' '));
  const wanted = [...answerWords(q.options[q.answer])];
  return wanted.filter((w) => said.has(w)).length * 2 >= wanted.length && wanted.length > 0;
}

/* ---------- Choosing them ---------- */

const isPassage = (r: RecallItem): r is Extract<RecallItem, { kind: 'verse' }> => r.kind === 'verse';

/**
 * Cards seen before that are due again, those waiting longest first: an objection and a question by turns. The more there
 * are waiting, the more of them there are in a round.
 */
export function feedReviews(p: Progress, audience: Audience | null, now = Date.now()): Card[] {
  const topics = orderedTopics(audience);
  const objections = dueObjections(topics, p, now);
  const quiz = dueIn(topics.flatMap((t) => t.quiz), p, now);
  const passages = dueRecallItems(topics, p, now).filter(isPassage);
  const judged = dueIn(ARGUMENTS, p, now);
  const gaps = dueIn(GAPS, p, now);
  const verses = dueVerses(p, now);
  const waiting = [objections, quiz, passages, judged, gaps, verses].reduce((n, xs) => n + xs.length, 0);
  const room = Math.min(REVIEWS.most, Math.max(REVIEWS.few, Math.ceil(waiting / SPREAD)));
  const some = <T>(xs: readonly T[], card: (x: T) => Card): Card[] => xs.slice(0, room).map(card);

  // Every other question is from a quiz, since most are. The lighter kinds take turns at the rest.
  const questions = inTurn(some(quiz, quizCard), inTurn(some(judged, judgeCard), some(passages, recallCard), some(gaps, verseCard)));
  // A passage the learner chose to memorize always has a place.
  const said = some(verses, reciteCard).slice(0, room > REVIEWS.few ? 2 : 1);
  return [...inTurn(some(objections, (d) => objectionCard(d.objection, d.topic)), questions).slice(0, room - said.length), ...said];
}

/** The first of each list, then the second of each, and so on until all are used up. */
const inTurn = (...lists: Card[][]): Card[] => Array.from({ length: Math.max(...lists.map((l) => l.length)) }, (_, i) => lists.flatMap((l) => l.slice(i, i + 1))).flat();

/**
 * New cards from one lesson, in blocks that must stay together: a part of the lesson with its question, an objection with
 * its comeback. With the lesson `alone`, more of its objections take the place of a verse from elsewhere.
 */
function lessonBlocks(topic: Topic, p: Progress, now: number, alone = false): Card[][] {
  const fresh = <T extends { id: string }>(xs: readonly T[]) => shuffle(xs.filter((x) => p.quizLog[x.id] === undefined));
  const checks = sectionChecks(topic);
  const asked = new Set<string>();
  const question = (pool: QuizQuestion[]): Card[] => {
    const open = pool.filter((q) => standsAlone(q) && !asked.has(q.id));
    return drawQuestions(open, 1, p, now).map((q) => {
      asked.add(q.id);
      return quizCard(q);
    });
  };
  const parts = p.lessonsRead[topic.id] ? [] : topic.lesson.flatMap((s, section) => {
    if (!s.keyLine || p.ideas[ideaKey(topic.id, section)]) return [];
    return [[{ key: `i:${topic.id}:${section}`, kind: 'idea' as const, topicId: topic.id, section, title: s.heading, line: s.keyLine }, ...readingCards(topic, section), ...question(fresh(checks[section].filter((q) => answered(q, topic, section))))]];
  });
  const objections = topic.objections.filter((o) => !p.drills[o.id]).map((o) => [objectionCard(o, topic), ...comebackCard(o, topic)]);
  const judge = fresh(ARGUMENTS.filter((a) => a.topicId === topic.id)).slice(0, 1).map((a) => [judgeCard(a)]);
  const passage = fresh(recallItems(topic).filter(isPassage)).slice(0, 1).map((r) => [recallCard(r)]);
  const gap = alone ? [] : GAPS.filter((g) => p.quizLog[g.id] === undefined).slice(0, 1).map((g) => [verseCard(g)]);
  // Those of the lesson's own that are due come first. But with nothing left to read or to answer, one is asked that
  // never was, so that every day goes on with the lesson.
  const onward = parts.length || objections.length ? [] : question(fresh(topic.quiz));
  const more = [onward, ...Array.from({ length: ROUND }, () => question(topic.quiz))];
  return [objections[0], parts[0], judge[0], parts[1], objections[1], gap[0], passage[0], ...(alone ? objections.slice(2, 4) : []), ...more].filter((b): b is Card[] => Boolean(b?.length));
}

const stepCard = (n: Exclude<NextUp, { kind: 'topic' }>): Card =>
  n.kind === 'boss'
    ? { key: `s:${n.step.key}`, kind: 'step', title: n.step.section.title, line: 'You have finished every lesson in this section. Pass the challenge to move on.', to: `/boss/${n.track.id}/${n.step.sectionIndex}`, button: 'Take the challenge' }
    : { key: `s:exam:${n.track.id}`, kind: 'step', title: `${n.track.title}: final exam`, line: 'You have finished the whole track. The exam draws on every lesson in it.', to: `/exam/${n.track.id}`, button: 'Go to the exam' };

/** One round: what is due, woven through what is new. A challenge that has opened comes last. */
export function buildFeed(p: Progress, audience: Audience | null, now = Date.now()): Card[] {
  const next = nextUp(p, audience);
  const reviews = feedReviews(p, audience, now);
  const known = orderedTopics(audience).filter((t) => topicStarted(p, t));
  const topics =
    next?.kind === 'topic' ? [next.topic]
      : next?.kind === 'boss' ? next.step.section.topicIds.map((id) => getTopic(id)).filter((t): t is Topic => Boolean(t))
        : known.length ? shuffle(known).slice(0, 6) : [];
  const perTopic = topics.map((t) => lessonBlocks(t, p, now));
  // One lesson is taken in order; several are taken a block at a time from each.
  const blocks = perTopic.length === 1 ? perTopic[0] : Array.from({ length: Math.max(0, ...perTopic.map((b) => b.length)) }, (_, i) => perTopic.flatMap((b) => (b[i] ? [b[i]] : []))).flat();

  const end = next && next.kind !== 'topic' ? [stepCard(next)] : [];
  return [...deal(blocks, reviews, ROUND - end.length), ...end];
}

/** The next cards of one lesson, for a learner who goes further than the day's own: those that the days to come would bring. */
export const buildLesson = (p: Progress, topic: Topic, now = Date.now()): Card[] => deal(lessonBlocks(topic, p, now, true), [], ROUND);

/** As many of the blocks as a round has room for besides its reviews, which open it and come after each block. */
function deal(blocks: Card[][], reviews: Card[], room: number): Card[] {
  const cards: Card[] = [];
  const has = new Set<string>();
  const asking = (cs: Card[]) => cs.filter(asks).length;
  const full = () => cards.length >= room || asking(cards) >= ASKING;
  let parts = 0;
  const add = (block: Card[]) => {
    const b = block.filter((c) => !has.has(c.key));
    const part = b[0]?.kind === 'idea';
    if (b.length !== block.length || cards.length + b.length > room || asking(cards) + asking(b) > ASKING || (part && parts === PARTS)) return;
    if (part) parts++;
    b.forEach((c) => has.add(c.key));
    cards.push(...b);
  };
  const waiting = [...reviews];
  const kept = () => waiting.reduce((n, c) => n + (has.has(c.key) ? 0 : 1), 0);
  if (waiting.length) add([waiting.shift()!]);
  for (const block of blocks) {
    if (cards.length + block.length + kept() <= room && asking(cards) + asking(block) + kept() <= ASKING) add(block);
    waiting.splice(0, reviews.length > REVIEWS.few ? 2 : 1).forEach((c) => add([c]));
    if (full()) break;
  }
  for (const c of waiting) add([c]);
  return cards;
}

/** Seconds a card tends to take: longest where the learner has to say something, shortest where there is only a line to read. */
const SECONDS: Partial<Record<Card['kind'], number>> = { idea: 10, read: 15, scripture: 15, objection: 35, recite: 35, step: 5 };
/** About how many minutes these cards will take. Said to the learner, so rounded up. */
export const minutesFor = (cards: Card[]): number => Math.max(1, Math.ceil(cards.reduce((sum, c) => sum + (SECONDS[c.kind] ?? 20), 0) / 60));

export interface DayPlan {
  reviews: number;
  /** Whether there is anything new besides them. */
  fresh: boolean;
  minutes: number;
}

/** What a day's practice will hold if nothing is practiced before then, or null when the path is finished and nothing is due. */
export function planFor(p: Progress, audience: Audience | null, day: number): DayPlan | null {
  const reviews = feedReviews(p, audience, day).length;
  if (!reviews && !nextUp(p, audience)) return null;
  const cards = buildFeed(p, audience, day);
  return cards.length ? { reviews, fresh: cards.length > reviews, minutes: minutesFor(cards) } : null;
}

/* ---------- Answers ---------- */

/** Puts a missed card back into the round a few places on, once, with its options in a new order. */
export function withReturn(cards: Card[], key: string, a: Answer): Card[] {
  const at = cards.findIndex((c) => c.key === key);
  const card = cards[at];
  const missed = card && (isRated(card) ? a === 'again' : !wasRight(card, a));
  if (!missed || isReturn(card)) return cards;
  let to = Math.min(at + RETURN_AFTER, cards.length);
  // Never between an objection and its comeback, nor within a part of a lesson or before its question, nor after the closing challenge.
  while (to < cards.length && follows(cards[to], cards[to - 1])) to++;
  if (cards[to - 1]?.kind === 'step') to--;
  return [...cards.slice(0, to), returned(card), ...cards.slice(to)];
}

const READING = new Set<Card['kind'] | undefined>(['idea', 'read', 'scripture']);
const follows = (c: Card, before: Card | undefined): boolean => READING.has(before?.kind) || (c.kind === 'objection' && Boolean(c.after) && !isReturn(c));

/* ---------- Clearing a lesson ---------- */

export interface Cover {
  /** Parts read, and objections answered. */
  parts: number;
  objections: number;
  /** Whether that is all of them. */
  read: boolean;
  answered: boolean;
  /** Different questions asked, and those now answered right. */
  asked: number;
  right: number;
}

/** How much of a lesson the learner has met: its ideas, its objections, and its questions with how many they now get right. */
export function coverOf(p: Progress, topic: Topic): Cover {
  const answers = topic.quiz.map((q) => p.quizLog[q.id]).filter((r) => r !== undefined);
  const parts = p.lessonsRead[topic.id] ? topic.lesson.length : topic.lesson.filter((_, i) => p.ideas[ideaKey(topic.id, i)]).length;
  const objections = topic.objections.filter((o) => p.drills[o.id]).length;
  return {
    parts,
    objections,
    read: parts === topic.lesson.length,
    answered: objections === topic.objections.length,
    asked: answers.length,
    right: answers.filter((r) => r === 1).length,
  };
}

/** The quiz score the feed has earned for a lesson once it has covered everything in it, or null until then. */
export function feedScore(p: Progress, topic: Topic): number | null {
  const c = coverOf(p, topic);
  if (!c.read || !c.answered || c.asked < ENOUGH_ASKED || (p.quizBest[topic.id] ?? 0) >= SEAL_QUIZ) return null;
  const score = c.right / c.asked;
  return score >= SEAL_QUIZ ? score : null;
}

/** How far through a lesson the learner is, from 0 to 1: its reading, its objections and its questions count alike. */
export function lessonShare(p: Progress, topic: Topic): number {
  if (topicCleared(p, topic)) return 1;
  const c = coverOf(p, topic);
  const quiz = (p.quizBest[topic.id] ?? 0) >= SEAL_QUIZ ? 1 : c.asked && Math.min(1, c.asked / ENOUGH_ASKED) * Math.min(1, c.right / c.asked / SEAL_QUIZ);
  return (c.parts / topic.lesson.length + c.objections / topic.objections.length + quiz) / 3;
}
