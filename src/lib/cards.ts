import { topics, type Objection, type QuizQuestion, type Topic } from '../content';
import type { Argument, TimelineEvent, Verdict } from '../content/games';
import type { Place } from '../content/maps';
import type { VerseGap } from '../content/verseGaps';
import { yearsBetween } from './eras';
import type { Essential } from './essentials';
import { chainOf, type Exchange, type GapQuestion, type LessonArgument, type Question } from './games';
import type { MapQuestion } from './mapGame';
import type { MapView } from './mapLayout';
import type { Memory } from './memory';
import { progress, XP, type Confidence } from './progress';
import { shuffleOptions } from './quizDraw';
import type { RecallItem } from './recall';
import { shuffle } from './shuffle';
import { verseId } from './verses';
import { wordMatches } from './words';

/**
 * A full-screen card. The feed is made of these, and so is every quiz, game, review, challenge and exam, so that a
 * question looks and answers the same wherever it is met. A card with an `id` is scheduled for review once answered.
 */
export type Card = { key: string } & (
  /** An objection, or (with `after`) the comeback to the answer just given. Rated by the learner. */
  | { kind: 'objection'; id: string; topicId: string; says: string; answer: string; points: string[]; after?: string }
  /** Something being memorized: said from memory, with help while it is new, and then checked. Rated by that check or by the learner. */
  | { kind: 'recite'; id: string; ref: string }
  /** The other way around: its words, or what a hadith reports, and four places they might be from. */
  | { kind: 'cite'; ref: string; text: string; gist: boolean; options: string[]; answer: number }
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
  /** What they say, and several replies in short. A comeback met on its own also says what came `earlier`. */
  | { kind: 'reply'; topicId: string; says: string; comeback: boolean; earlier?: string; options: string[]; answer: number; full: string }
  /** An argument with one step missing, and the steps that might fill it. */
  | { kind: 'build'; topicId: string; steps: string[]; gap: number; options: string[]; answer: number; whys: (string | undefined)[] }
  /** A place on a lesson's map, marked there or told by a `clue`. The `fact` is what the lesson says of it, for afterward. */
  | { kind: 'place'; topicId: string; view: MapView; clue?: string; fact?: string; options: string[]; answer: number }
  /** A key line with one word left out, to be typed. */
  | { kind: 'gap'; id: string; topicId: string; title: string; before: string; word: string; after: string }
  /** Things to put in order. `items` are in the right order; `shown` is the order they are laid out in. */
  | { kind: 'order'; id?: string; topicId?: string; ask: string; items: { text: string; note?: string }[]; shown: number[] }
  /** The section challenge or final exam that comes next on the path. */
  | { kind: 'step'; title: string; line: string; to: string; button: string }
);

export type CardOf<K extends Card['kind']> = Extract<Card, { kind: K }>;

/* ---------- Making them ---------- */

export const objectionCard = (o: Objection, topic: Topic): Card => ({ key: `o:${o.id}`, kind: 'objection', id: o.id, topicId: topic.id, says: o.objection, answer: o.response, points: o.keyPoints });

/** The first comeback to an objection. */
export const comebackCard = (o: Objection, topic: Topic): Card[] =>
  (o.followUps ?? []).slice(0, 1).map((f) => ({ key: `o:${o.id}.0`, kind: 'objection', id: `${o.id}.0`, topicId: topic.id, says: f.reply, answer: f.answer, points: [], after: o.objection }));

/** An objection and one line of comebacks to it, as far as the conversation goes. Each comeback has an id of its own under the objection's. */
export const conversationCards = (o: Objection, topic: Topic): Card[] => [
  objectionCard(o, topic),
  ...chainOf(o, topic).slice(1).map((e, i, all): Card => ({ key: `o:${e.id}`, kind: 'objection', id: e.id, topicId: topic.id, says: e.prompt, answer: e.answer, points: [], after: i ? all[i - 1].prompt : o.objection })),
];

/** The objection a card or a rating belongs to, whether it is the objection itself or a comeback to it. */
export const rootOf = (id: string): string => id.split('.')[0];

export const reciteCard = (ref: string): Card => ({ key: `m:${ref}`, kind: 'recite', id: verseId(ref), ref });

export const citeCard = (m: Memory, places: { options: string[]; answer: number }): Card => ({ key: `c:${m.ref}`, kind: 'cite', ref: m.ref, text: m.text, gist: m.gist, ...places });

const TOPIC_OF = new Map(topics.flatMap((t) => t.quiz.map((q) => [q.id, t.id])));

export const quizCard = (q: QuizQuestion): Card => {
  const s = shuffleOptions(q);
  return { key: `q:${q.id}`, kind: 'choice', id: q.id, topicId: TOPIC_OF.get(q.id)!, question: s.question, options: s.options, answer: s.answer, why: s.explanation };
};

export const judgeCard = (a: Argument): Card => ({ key: `j:${a.id}`, kind: 'judge', id: a.id, topicId: a.topicId, claim: a.claim, verdict: a.verdict, why: a.why });

export const gapId = (g: VerseGap) => `gap:${g.ref}`;
export const verseCard = (g: VerseGap): Card => {
  const word = g.text.match(/\{(.+?)\}/)![1];
  const options = shuffle([word, ...g.wrong]);
  return { key: `v:${g.ref}`, kind: 'verse', id: gapId(g), ref: g.ref, text: g.text, options, answer: options.indexOf(word) };
};

/** The order to lay things out in: never the right one. */
function mixedUp(count: number): number[] {
  const right = Array.from({ length: count }, (_, i) => i);
  let shown = shuffle(right);
  while (count > 1 && shown.every((x, i) => x === i)) shown = shuffle(right);
  return shown;
}

/** A recall item as a card: a gap to fill, steps to order, or a passage to name. */
export function recallCard(r: RecallItem): Card {
  const at = { key: `q:${r.id}`, id: r.id, topicId: r.id.split(':')[1] };
  if (r.kind === 'key') return { ...at, kind: 'gap', title: r.heading, before: r.before, word: r.word, after: r.after };
  if (r.kind === 'order') return { ...at, kind: 'order', ask: 'Put the argument in order, first premise to conclusion', items: r.steps.map((text) => ({ text })), shown: mixedUp(r.steps.length) };
  return { ...at, kind: 'choice', question: 'Which passage goes with this?', claim: r.keyLine, options: r.options, answer: r.answer, why: `The lesson cites ${r.options[r.answer]} for this.` };
}

/** Events to put in order. Each says, once checked, when it was and how long after the one before. */
export function datesCard(events: readonly TimelineEvent[]): Card {
  const sorted = [...events].sort((a, b) => a.year - b.year);
  const items = sorted.map((e, i) => {
    const since = i ? yearsBetween(sorted[i - 1].year, e.year) : 0;
    return { text: e.label, note: since ? `${e.when} · ${since.toLocaleString('en-US')} years later` : e.when };
  });
  return { key: sorted.map(eventKey).join(), kind: 'order', ask: 'Put these in order, earliest first', items, shown: mixedUp(items.length) };
}

/** What the games remember of an event, a place or a step: its card's key, or for events in order one key for each. */
export const eventKey = (e: Pick<TimelineEvent, 'id'>): string => `d:${e.id}`;
export const placeKey = (p: Pick<Place, 'name'>, toldIn?: string): string => (toldIn ? `w:${toldIn}:${p.name}` : `p:${p.name}`);
export const replyKey = (e: Pick<Exchange, 'id'>): string => `e:${e.id}`;
export const stepKey = (a: LessonArgument, gap: number): string => `b:${a.topic.id}:${a.heading}:${gap}`;

export const replyCard = ({ exchange: e, options, answer }: Question, alone = false): Card => ({
  key: replyKey(e), kind: 'reply', topicId: e.topic.id, says: e.prompt, comeback: e.depth > 0, ...(alone && e.depth > 0 && { earlier: e.root }), options, answer, full: e.answer,
});

export const buildCard = ({ argument, gap, options, answer, whys }: GapQuestion): Card => ({
  key: stepKey(argument, gap), kind: 'build', topicId: argument.topic.id, steps: argument.steps, gap, options, answer, whys,
});

export const placeCard = ({ target, ...q }: MapQuestion): Card => ({ key: placeKey(target, q.clue && q.topicId), kind: 'place', ...q });

/** Where to go from card `i` once it is dealt with: the first card after it that is not `done`, or past the last. */
export function nextOpen(done: readonly boolean[], i: number): number {
  const next = done.findIndex((d, n) => n > i && !d);
  return next < 0 ? done.length : next;
}

/* ---------- Answering them ---------- */

/** A rating, a verdict, the word typed ('' for none), an order as "2,0,1", or the index picked (-1 when time ran out). */
export type Answer = string | number;

const TOLD = ['idea', 'read', 'scripture', 'step'] as const;
export type AskingCard = Exclude<Card, { kind: (typeof TOLD)[number] }>;
export const asks = (c: Card): c is AskingCard => !(TOLD as readonly string[]).includes(c.kind);

/** Whether the learner rates their own answer to this card. */
export const isRated = (c: Card): c is CardOf<'objection' | 'recite'> => c.kind === 'objection' || c.kind === 'recite';

/** For things put in order: how many are in the right place. */
export const placed = (c: CardOf<'order'>, a: Answer): number => String(a).split(',').filter((x, i) => x === String(i) && i < c.items.length).length;

/** Whether an answer was right or, for a card the learner rates, whether they called it Solid or better. */
export function wasRight(c: Card, a: Answer | undefined): boolean {
  if (a === undefined || !asks(c)) return false;
  switch (c.kind) {
    case 'objection': case 'recite': return a === 'solid' || a === 'teach';
    case 'judge': return a === c.verdict;
    case 'gap': return wordMatches(String(a), c.word);
    case 'order': return placed(c, a) === c.items.length;
    default: return a === c.answer;
  }
}

/** The rating to suggest from how many of the key points the learner says they made. */
export const suggestFromPoints = (made: number, of: number): Confidence | undefined => (made === 0 ? undefined : made === of ? 'solid' : 'shaky');

/** Each thing a card without an id asked about, and whether that was right. */
function playedIn(c: Card, a: Answer): Record<string, boolean> {
  if (c.kind !== 'order') return { [c.key]: wasRight(c, a) };
  const order = String(a).split(',');
  return Object.fromEntries(c.key.split(',').map((id, i) => [id, order[i] === String(i)]));
}

/** Records an answer in the learner's progress, where it is scheduled to come back. What a card without an id asked is only remembered for its game. */
export function record(c: Card, a: Answer): void {
  if (isRated(c)) progress.rateDrill(c.id, a as Confidence, isReturn(c));
  // Only the passage itself has a date to come back on.
  else if (c.kind === 'cite') wasRight(c, a) && !isReturn(c) ? progress.award(XP.quizCorrect) : progress.recordPractice();
  else if ('id' in c && c.id) {
    const right = wasRight(c, a);
    progress.recordAnswer(c.id, right);
    if (right) progress.award(XP.quizCorrect);
    else progress.recordPractice();
  } else progress.recordPlayed(playedIn(c, a));
}

/** The passages of one round, each asked for from its reference and then, once another has come between, the other way around. */
export function memoryCards(them: readonly { said: Card; cited?: Card }[]): Card[] {
  return them.flatMap(({ said }, i) => [said, ...(them[i - 1]?.cited ? [them[i - 1].cited!] : [])]).concat(them.at(-1)?.cited ?? []);
}

const RETURNED = '~';
export const isReturn = (c: Card): boolean => c.key.endsWith(RETURNED);
/** The same card again, later in the round, with its options in a new order. */
export function returned(c: Card): Card {
  const back: Card = { ...c, key: c.key + RETURNED };
  if (back.kind !== 'choice' && back.kind !== 'verse' && back.kind !== 'cite') return back;
  const right = back.options[back.answer];
  const options = [...back.options.slice(1), back.options[0]];
  return { ...back, options, answer: options.indexOf(right) };
}
