import type { FollowUp, Objection, Topic } from '../content';
import type { TimelineEvent } from '../content/games';
import { sentences } from './sentences';
import { shuffle } from './shuffle';
import { MORE_ARGUMENTS } from '../content/arguments';
import { TRAPS, type Trap } from '../content/argumentTraps';
import { OTHER_WAYS } from '../content/ways';

/** One turn of a conversation: what the other person says, and the lesson's answer to it. */
export interface Exchange {
  id: string;
  prompt: string;
  answer: string;
  topic: Topic;
  /** 0 for the opening objection, 1 for a first comeback, and so on. */
  depth: number;
  /** The objection that opened this line of conversation. */
  root: string;
}

/** A turn posed as a choice: the right answer among others, each in a sentence or two. */
export interface Question {
  exchange: Exchange;
  options: string[];
  /** Index into options. */
  answer: number;
}

/** The opening of an answer: whole sentences until it is long enough to recognize, cut short if it runs on. */
export function snippet(text: string, min = 70, max = 170): string {
  let out = '';
  for (const s of sentences(text)) {
    if (out.length >= min) break;
    out += `${out && ' '}${s}`;
  }
  return out.length > max ? `${out.slice(0, max).replace(/\s+\S*$/, '')}…` : out;
}

const followUpExchanges = (followUps: FollowUp[] | undefined, topic: Topic, id: string, depth: number, root: string): Exchange[] =>
  (followUps ?? []).flatMap((f, i) => [
    { id: `${id}.${i}`, prompt: f.reply, answer: f.answer, topic, depth, root },
    ...followUpExchanges(f.followUps, topic, `${id}.${i}`, depth + 1, root),
  ]);

/** Every turn in a topic: each objection and every comeback beneath it. */
export const exchangesOf = (topic: Topic): Exchange[] =>
  topic.objections.flatMap((o) => [
    { id: o.id, prompt: o.objection, answer: o.response, topic, depth: 0, root: o.objection },
    ...followUpExchanges(o.followUps, topic, o.id, 1, o.objection),
  ]);

/** One line of conversation: the objection, then one comeback at each level, the one `pick` names or else any. */
export function chainOf(objection: Objection, topic: Topic, pick = (ids: string[]): number => Math.floor(Math.random() * ids.length)): Exchange[] {
  const chain: Exchange[] = [{ id: objection.id, prompt: objection.objection, answer: objection.response, topic, depth: 0, root: objection.objection }];
  let level = objection.followUps;
  let id = objection.id;
  while (level?.length) {
    const i = pick(level.map((_, n) => `${id}.${n}`));
    id = `${id}.${i}`;
    chain.push({ id, prompt: level[i].reply, answer: level[i].answer, topic, depth: chain.length, root: objection.objection });
    level = level[i].followUps;
  }
  return chain;
}

/** The words that carry a text's meaning, near enough: those of four letters or more, by their stems, and numbers. */
const stemsOf = (text: string): Set<string> => new Set((text.toLowerCase().match(/[\p{L}’]{4,}|\d+/gu) ?? []).map((w) => w.slice(0, 6)));

const GISTS = new Map<string, string>([
  // Chosen by hand, where the rule below picks a courtesy or stops inside a quotation.
  ['hc-1.1', 'You don’t need to answer it now. If it turned out to be true, would you want to know?'],
  ['sg-1.1', 'When you stand before God, do you know what he will say to you? I do not ask it to unsettle you.'],
  ['id-5.1', 'Nobody is told to uphold a book that has been replaced.'],
]);
/**
 * An answer in a sentence or two, to be told from others: the short way of saying it, or where it has none the
 * sentences that share the fewest words with the lesson's other answers. Its opening will not do, because so many
 * open with the same courtesy: “I understand,” or “That’s a fair question.”
 */
export function gist(e: Exchange): string {
  const short = OTHER_WAYS[e.id]?.short ?? GISTS.get(e.id);
  if (short) return short;
  const others = exchangesOf(e.topic).filter((x) => x.id !== e.id).map((x) => stemsOf(x.answer));
  const rare = (text: string) => [...stemsOf(text)].reduce((sum, w) => sum + 1 / (1 + others.filter((o) => o.has(w)).length), 0);
  const all = sentences(e.answer);
  // A run may start anywhere but inside a quotation or at the reference that follows one.
  const whole = (r: string) => r.length >= 70 && !/^\(|…$/.test(r) && r.split('“').length === r.split('”').length;
  const runs = all.map((_, i) => snippet(all.slice(i).join(' ')));
  const best = runs.filter(whole).reduce((a, b) => (a && rare(a) >= rare(b) ? a : b), '') || runs[0];
  GISTS.set(e.id, best);
  return best;
}

/** Poses a turn as a choice among `count` answers. Wrong options come from the same topic first, which makes them plausible. */
export function ask(exchange: Exchange, pool: Exchange[], count = 3): Question {
  const right = gist(exchange);
  const others = shuffle(pool.filter((e) => e.id !== exchange.id));
  const near = others.filter((e) => e.topic.id === exchange.topic.id);
  const far = others.filter((e) => e.topic.id !== exchange.topic.id);
  const wrong: string[] = [];
  for (const e of [...near, ...far]) {
    const s = gist(e);
    if (s !== right && !wrong.includes(s)) wrong.push(s);
    if (wrong.length === count - 1) break;
  }
  const options = shuffle([right, ...wrong]);
  return { exchange, options, answer: options.indexOf(right) };
}

/** How many answers may be missed in a challenge of this length while still reaching the pass mark. */
export const missesAllowed = (rounds: number, pass: number): number => rounds - Math.ceil(rounds * pass);

/** Events in one Timeline hand. */
export const HAND = 5;
/** Events in one hand are at least this many years apart, so the order is never a coin toss. */
const MIN_GAP = 5;

/** Draws a hand of events with clearly different dates, taking the first in the list that fit together. If those leave no room for a whole hand, it takes whichever do. */
export function drawHand(events: readonly TimelineEvent[], size = HAND): TimelineEvent[] {
  const fitting = (from: readonly TimelineEvent[]): TimelineEvent[] => {
    const hand: TimelineEvent[] = [];
    for (const e of from) if (hand.length < size && hand.every((h) => Math.abs(h.year - e.year) >= MIN_GAP)) hand.push(e);
    return hand;
  };
  const hand = fitting(events);
  // Earliest first is the order that fits the most of them in.
  return hand.length === size ? hand : fitting([...events].sort((a, b) => a.year - b.year));
}

/** An argument a lesson makes, step by step: premises, then the conclusion. */
export interface LessonArgument {
  topic: Topic;
  heading: string;
  steps: string[];
  /** Near misses written for each step. */
  traps?: Trap[][];
}

/** An argument with one step taken out, to be chosen from a list. */
export interface GapQuestion {
  argument: LessonArgument;
  /** Index of the missing step. */
  gap: number;
  options: string[];
  /** Index into options. */
  answer: number;
  /** For each option, why it fails as the missing step, where the option is a written near miss. */
  whys: (string | undefined)[];
}

/** Every argument in these topics' lessons: those the lessons number, and those they make in running text. */
export const argumentsOf = (topics: Topic[]): LessonArgument[] =>
  topics.flatMap((topic) => [
    ...topic.lesson.flatMap(({ heading, argument: steps }) =>
      (steps && steps.length >= 3 ? [{ topic, heading, steps, traps: TRAPS.find((t) => t.topicId === topic.id && t.heading === heading)?.traps }] : [])),
    ...MORE_ARGUMENTS.filter((a) => a.topicId === topic.id).map(({ heading, steps, traps }) => ({ topic, heading, steps, traps })),
  ]);

/**
 * Takes one step out of an argument, `gap` or else any. Wrong options are steps from other arguments in the same role
 * (a conclusion for a missing conclusion, a premise for a missing premise), so each one reads as a possible step.
 */
export function gapQuestion(argument: LessonArgument, all: LessonArgument[], count = 4, near: (a: LessonArgument) => boolean = () => false, gap = Math.floor(Math.random() * argument.steps.length)): GapQuestion {
  const conclusion = gap === argument.steps.length - 1;
  const right = argument.steps[gap];
  // Arguments on a nearby subject come first: their steps are the harder ones to rule out.
  const mixed = shuffle(all.filter((a) => a !== argument));
  const others = [...mixed.filter(near), ...mixed.filter((a) => !near(a))];
  const sameRole = others.flatMap((a) => (conclusion ? [a.steps[a.steps.length - 1]] : a.steps.slice(0, -1)));
  const otherRole = others.flatMap((a) => (conclusion ? a.steps.slice(0, -1) : [a.steps[a.steps.length - 1]]));
  // Written near misses come first: they look like the missing step and fail as it. Steps from other arguments fill any gap.
  const traps = shuffle(argument.traps?.[gap] ?? []);
  const why = new Map(traps.map((t) => [t.text, t.why]));
  const wrong: string[] = [];
  for (const step of [...traps.map((t) => t.text), ...sameRole, ...otherRole]) {
    if (wrong.length === count - 1) break;
    if (!argument.steps.includes(step) && !wrong.includes(step)) wrong.push(step);
  }
  const options = shuffle([right, ...wrong]);
  return { argument, gap, options, answer: options.indexOf(right), whys: options.map((o) => why.get(o)) };
}
