import { getTopic, type Objection, type QuizQuestion, type Topic } from '../content';
import { ARGUMENTS, type Verdict } from '../content/games';
import { VERSE_GAPS, type VerseGap } from '../content/verseGaps';
import { dueObjections } from './due';
import { essentialsOf, type Essential } from './essentials';
import { sectionChecks } from './lessonSteps';
import { nextUp, type NextUp } from './nextUp';
import { ideaKey, ideasSeen, topicStarted } from './path';
import { orderedTopics, type Audience } from './profile';
import { isDue, SEAL_QUIZ, type Progress } from './progress';
import { drawQuestions, dueIn, shuffleOptions } from './quizDraw';
import { dueRecallItems, recallItems, type RecallItem } from './recall';
import { shuffle } from './shuffle';
import { verseId } from './verses';

/**
 * Today's feed: one round of full-screen cards. It follows the guided path, so new cards come only from the lesson the
 * learner has reached, mixed with earlier ones that are due again. Every answer goes into the same record as the
 * lessons, quizzes and drills, so swiping moves a learner along the path.
 */
export type FeedCard = { key: string } & (
  /** An objection, or (with `after`) the comeback to the answer just given. Rated by the learner. */
  | { kind: 'objection'; id: string; topicId: string; says: string; answer: string; points: string[]; after?: string }
  /** A memory verse, said from memory and then checked. Rated by the learner. */
  | { kind: 'recite'; id: string; ref: string }
  /** The opening of one part of a lesson: its key line. */
  | { kind: 'idea'; topicId: string; section: number; title: string; line: string }
  /** The rest of that part's essentials, in the lesson's own words: `n` of `of` cards. */
  | ({ kind: 'read'; topicId: string; section: number; title: string; n: number; of: number } & Extract<Essential, { text: string }>)
  | ({ kind: 'scripture'; topicId: string; section: number; title: string; n: number; of: number } & Exclude<Essential, { text: string }>)
  /** A quiz question, or a claim and four passages. */
  | { kind: 'choice'; id: string; topicId: string; question: string; claim?: string; options: string[]; answer: number; why: string }
  /** An argument to judge: use it, overstated, or leave it alone. */
  | { kind: 'judge'; id: string; topicId: string; claim: string; verdict: Verdict; why: string }
  | { kind: 'verse'; id: string; ref: string; text: string; options: string[]; answer: number }
  /** The section challenge or final exam that comes next on the path. */
  | { kind: 'step'; title: string; line: string; to: string; button: string }
);

export type CardOf<K extends FeedCard['kind']> = Extract<FeedCard, { kind: K }>;

/** The most cards in a round, before any that come back after a miss. */
export const ROUND = 18;
/** The most of them that ask something, which is what limits a round with nothing to read in it. */
export const ASKING = 12;
/** Parts of lessons read in a round. */
export const PARTS = 2;
const REVIEWS = 4;
/** How many cards later a missed one returns. */
const RETURN_AFTER = 4;
/** Different questions a lesson must have been asked before the feed can clear it: as many as its quiz asks. */
export const ENOUGH_ASKED = 10;

/* ---------- Making cards ---------- */

const objectionCard = (o: Objection, topic: Topic): FeedCard => ({ key: `o:${o.id}`, kind: 'objection', id: o.id, topicId: topic.id, says: o.objection, answer: o.response, points: o.keyPoints });

const comebackCard = (o: Objection, topic: Topic): FeedCard[] =>
  (o.followUps ?? []).slice(0, 1).map((f) => ({ key: `o:${o.id}.0`, kind: 'objection', id: `${o.id}.0`, topicId: topic.id, says: f.reply, answer: f.answer, points: [], after: o.objection }));

const quizCard = (q: QuizQuestion, topicId: string): FeedCard => {
  const s = shuffleOptions(q);
  return { key: `q:${q.id}`, kind: 'choice', id: q.id, topicId, question: s.question, options: s.options, answer: s.answer, why: s.explanation };
};

const passageCard = (r: Extract<RecallItem, { kind: 'verse' }>): FeedCard => ({
  key: `q:${r.id}`, kind: 'choice', id: r.id, topicId: r.id.split(':')[1], question: 'Which passage goes with this?', claim: r.keyLine, options: r.options, answer: r.answer, why: `The lesson cites ${r.options[r.answer]} for this.`,
});

const judgeCard = (a: (typeof ARGUMENTS)[number]): FeedCard => ({ key: `j:${a.id}`, kind: 'judge', id: a.id, topicId: a.topicId, claim: a.claim, verdict: a.verdict, why: a.why });

const gapId = (g: VerseGap) => `gap:${g.ref}`;
const GAPS = VERSE_GAPS.map((g) => ({ ...g, id: gapId(g) }));
const verseCard = (g: VerseGap): FeedCard => {
  const word = g.text.match(/\{(.+?)\}/)![1];
  const options = shuffle([word, ...g.wrong]);
  return { key: `v:${g.ref}`, kind: 'verse', id: gapId(g), ref: g.ref, text: g.text, options, answer: options.indexOf(word) };
};

/** The essentials of one part of a lesson, to be read straight after its idea. */
const readingCards = (topic: Topic, section: number): FeedCard[] =>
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

/** Cards seen before that are due again, up to four: objections and questions first, then the lighter kinds. */
export function feedReviews(p: Progress, audience: Audience | null, now = Date.now()): FeedCard[] {
  const topics = orderedTopics(audience);
  const topicOf = new Map(topics.flatMap((t) => t.quiz.map((q) => [q.id, t.id])));
  const objections = dueObjections(topics, p, now).slice(0, 2).map((d) => objectionCard(d.objection, d.topic));
  const questions = dueIn(topics.flatMap((t) => t.quiz), p, now).slice(0, 2).map((q) => quizCard(q, topicOf.get(q.id)!));
  const verse = p.verses.filter((r) => isDue(p, verseId(r), now)).sort((a, b) => (p.review[verseId(a)]?.due ?? 0) - (p.review[verseId(b)]?.due ?? 0))[0];
  const lighter: FeedCard[] = [
    ...(verse ? [{ key: `m:${verse}`, kind: 'recite' as const, id: verseId(verse), ref: verse }] : []),
    ...dueIn(ARGUMENTS, p, now).slice(0, 1).map(judgeCard),
    ...dueRecallItems(topics, p, now).filter(isPassage).slice(0, 1).map(passageCard),
    ...dueIn(GAPS, p, now).slice(0, 1).map(verseCard),
  ];
  const mixed = [objections[0], questions[0], objections[1], questions[1]].filter(Boolean);
  // A verse the learner chose to memorize always has a place; the other light ones fill what is left.
  return [...mixed.slice(0, verse ? REVIEWS - 1 : REVIEWS), ...lighter].slice(0, REVIEWS);
}

/** New cards from one lesson, in blocks that must stay together: a part of the lesson with its question, an objection with its comeback. */
function lessonBlocks(topic: Topic, p: Progress, now: number): FeedCard[][] {
  const fresh = <T extends { id: string }>(xs: readonly T[]) => shuffle(xs.filter((x) => p.quizLog[x.id] === undefined));
  const checks = sectionChecks(topic);
  const asked = new Set<string>();
  const question = (pool: QuizQuestion[]): FeedCard[] => {
    const open = pool.filter((q) => standsAlone(q) && !asked.has(q.id));
    return drawQuestions(open, 1, p, now).map((q) => {
      asked.add(q.id);
      return quizCard(q, topic.id);
    });
  };
  const parts = p.lessonsRead[topic.id] ? [] : topic.lesson.flatMap((s, section) => {
    if (!s.keyLine || p.ideas[ideaKey(topic.id, section)]) return [];
    return [[{ key: `i:${topic.id}:${section}`, kind: 'idea' as const, topicId: topic.id, section, title: s.heading, line: s.keyLine }, ...readingCards(topic, section), ...question(fresh(checks[section].filter((q) => answered(q, topic, section))))]];
  });
  const objections = topic.objections.filter((o) => !p.drills[o.id]).map((o) => [objectionCard(o, topic), ...comebackCard(o, topic)]);
  const judge = fresh(ARGUMENTS.filter((a) => a.topicId === topic.id)).slice(0, 1).map((a) => [judgeCard(a)]);
  const passage = fresh(recallItems(topic).filter(isPassage)).slice(0, 1).map((r) => [passageCard(r)]);
  const gap = GAPS.filter((g) => p.quizLog[g.id] === undefined).slice(0, 1).map((g) => [verseCard(g)]);
  const more = Array.from({ length: ROUND }, () => question(topic.quiz));
  return [objections[0], parts[0], judge[0], parts[1], objections[1], gap[0], passage[0], ...more].filter((b): b is FeedCard[] => Boolean(b?.length));
}

const stepCard = (n: Exclude<NextUp, { kind: 'topic' }>): FeedCard =>
  n.kind === 'boss'
    ? { key: `s:${n.step.key}`, kind: 'step', title: n.step.section.title, line: 'You have finished every lesson in this section. Pass the challenge to open the next one.', to: `/boss/${n.track.id}/${n.step.sectionIndex}`, button: 'Take the challenge' }
    : { key: `s:exam:${n.track.id}`, kind: 'step', title: `${n.track.title}: final exam`, line: 'You have finished the whole track. The exam draws on every lesson in it.', to: `/exam/${n.track.id}`, button: 'Go to the exam' };

/** One round: what is due, woven through what is new. A challenge that has opened comes last. */
export function buildFeed(p: Progress, audience: Audience | null, now = Date.now()): FeedCard[] {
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
  const room = ROUND - end.length;
  const cards: FeedCard[] = [];
  const has = new Set<string>();
  const asking = (cs: FeedCard[]) => cs.filter(asks).length;
  const full = () => cards.length >= room || asking(cards) >= ASKING;
  let parts = 0;
  const add = (block: FeedCard[]) => {
    const b = block.filter((c) => !has.has(c.key));
    const part = b[0]?.kind === 'idea';
    if (b.length !== block.length || cards.length + b.length > room || asking(cards) + asking(b) > ASKING || (part && parts === PARTS)) return;
    if (part) parts++;
    b.forEach((c) => has.add(c.key));
    cards.push(...b);
  };
  // A review opens the round and one follows each new block, so new and old take turns.
  const waiting = [...reviews];
  const kept = () => waiting.reduce((n, c) => n + (has.has(c.key) ? 0 : 1), 0);
  if (waiting.length) add([waiting.shift()!]);
  for (const block of blocks) {
    if (cards.length + block.length + kept() <= room) add(block);
    if (waiting.length) add([waiting.shift()!]);
    if (full()) break;
  }
  for (const c of waiting) add([c]);
  return [...cards, ...end];
}

/* ---------- Answers ---------- */

/** Ratings for objections and memory verses; the index picked for choices and verses; the verdict for arguments. */
export type FeedAnswer = string | number;

export type AskingCard = Exclude<FeedCard, { kind: 'idea' | 'read' | 'scripture' | 'step' }>;
export const asks = (c: FeedCard): c is AskingCard => !['idea', 'read', 'scripture', 'step'].includes(c.kind);

/** Whether an answer was right, or for the cards the learner rates, whether they called it Solid. */
export function wasRight(c: FeedCard, a: FeedAnswer | undefined): boolean {
  if (a === undefined) return false;
  if (c.kind === 'objection' || c.kind === 'recite') return a === 'solid';
  if (c.kind === 'choice' || c.kind === 'verse') return a === c.answer;
  return c.kind === 'judge' && a === c.verdict;
}

const RETURNED = '~';
export const isReturn = (c: FeedCard): boolean => c.key.endsWith(RETURNED);

/** Puts a missed card back into the round a few places on, once, with its options in a new order. */
export function withReturn(cards: FeedCard[], key: string, a: FeedAnswer): FeedCard[] {
  const at = cards.findIndex((c) => c.key === key);
  const card = cards[at];
  const missed = card && (card.kind === 'objection' || card.kind === 'recite' ? a === 'again' : !wasRight(card, a));
  if (!missed || isReturn(card)) return cards;
  let back: FeedCard = { ...card, key: key + RETURNED };
  if (back.kind === 'choice' || back.kind === 'verse') {
    const right = back.options[back.answer];
    const options = [...back.options.slice(1), back.options[0]];
    back = { ...back, options, answer: options.indexOf(right) };
  }
  let to = Math.min(at + RETURN_AFTER, cards.length);
  // Never between an objection and its comeback, nor within a part of a lesson or before its question, nor after the closing challenge.
  while (to < cards.length && follows(cards[to], cards[to - 1])) to++;
  if (cards[to - 1]?.kind === 'step') to--;
  return [...cards.slice(0, to), back, ...cards.slice(to)];
}

const READING = new Set<FeedCard['kind'] | undefined>(['idea', 'read', 'scripture']);
const follows = (c: FeedCard, before: FeedCard | undefined): boolean => READING.has(before?.kind) || (c.kind === 'objection' && Boolean(c.after) && !isReturn(c));

/* ---------- Clearing a lesson ---------- */

export interface Cover {
  ideas: boolean;
  objections: boolean;
  asked: number;
  right: number;
}

/** How much of a lesson the learner has met: its ideas, its objections, and its questions with how many they now get right. */
export function coverOf(p: Progress, topic: Topic): Cover {
  const answers = topic.quiz.map((q) => p.quizLog[q.id]).filter((r) => r !== undefined);
  return {
    ideas: Boolean(p.lessonsRead[topic.id]) || ideasSeen(p, topic),
    objections: topic.objections.every((o) => p.drills[o.id]),
    asked: answers.length,
    right: answers.filter((r) => r === 1).length,
  };
}

/** The quiz score the feed has earned for a lesson once it has covered everything in it, or null until then. */
export function feedScore(p: Progress, topic: Topic): number | null {
  const c = coverOf(p, topic);
  if (!c.ideas || !c.objections || c.asked < ENOUGH_ASKED || (p.quizBest[topic.id] ?? 0) >= SEAL_QUIZ) return null;
  const score = c.right / c.asked;
  return score >= SEAL_QUIZ ? score : null;
}
