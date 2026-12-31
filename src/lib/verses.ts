import type { Passage } from './passages';
import type { Confidence } from './progress';
import { shuffle } from './shuffle';
import { wordMatches } from './words';

/** What a learner memorizes shares the objections' rating and review maps, under this id. */
export const verseId = (ref: string) => `verse:${ref}`;

export const verseText = (p: Passage): string => (p.v ?? []).map(([, t]) => t).join(' ');

/* ---------- Learning a passage word for word ---------- */

/** A passage's words in order, each with the dash or space after it. A dash parts two words, with or without spaces around it. */
export const wordsOf = (text: string): string[] => text.trim().match(/[^\s–—]+[\s–—]*|[\s–—]+/g) ?? [];

/** Keeps each word's first letter and all punctuation; the rest of the word becomes underscores. */
export const firstLetters = (text: string): string => text.replace(/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu, (w) => w[0] + '_'.repeat(w.length - 1));

/**
 * The steps from reading a passage to saying it from nothing. Each leaves the learner a little less to go on: more and
 * more words are cut down to their first letters, and then those go too.
 */
export const STEPS = ['read', 'some', 'most', 'letters', 'recall'] as const;
export type Step = (typeof STEPS)[number];
const CUT: Record<Step, number> = { read: 0, some: 1 / 3, most: 2 / 3, letters: 1, recall: 1 };

/**
 * Whether a step cuts down the word at this place. They are spread evenly over the passage, a word once cut stays cut at
 * the steps after it, and another `turn` picks others, so that the same words are not always the ones left standing.
 */
export const isCut = (place: number, step: Step, turn = 0): boolean => ((place + 1) * 0.6180339887 + turn * 0.37) % 1 < CUT[step];

/** The step to start on: as little help as the last rating earned. */
export const firstStep = (level: Confidence | undefined): Step => (level === 'solid' || level === 'teach' ? 'recall' : level === 'shaky' ? 'letters' : 'read');

/** A word without its capitals and punctuation, by which two are compared. Empty for a dash on its own. */
export const keyOf = (w: string): string => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

const STOP = /[.?!;:][”’"')\]]*\s*$|[–—]\s*$/;
const COMMA = /[,)…][”’"')\]]*\s*$/;
/** Words that a new breath can start on. */
const OPENS = new Set('and but or nor for that who whom which so if when while until because as than to in on by with from into through before after neither whether where'.split(' '));

/** How good a place to breathe comes after this word, from 0 for the end of a sentence. */
const breath = (word: string, next: string | undefined): number =>
  next === undefined || (STOP.test(word) && !/^\p{Lu}\.\s*$/u.test(word)) ? 0 : COMMA.test(word) ? 1 : OPENS.has(keyOf(next)) ? 4 : 12;

/**
 * A passage in phrases to be learned one at a time: about six words each, broken where a reader would breathe. There are
 * never more than a dozen or so, so that a longer passage has longer ones.
 */
export function phrases(text: string): string[] {
  const words = wordsOf(text);
  const n = words.length;
  const size = Math.max(6, Math.ceil(n / 7));
  const breaths = words.map((w, i) => breath(w, words[i + 1]));
  // The best way to part the first `end` words, for each `end` in turn: what it costs, and where its last phrase starts.
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  for (let end = 1; end <= n; end++) {
    best[end] = { cost: Infinity, from: 0 };
    let passed = 0;
    for (let from = end - 1; from >= Math.max(0, end - 2 * size); from--) {
      const length = end - from;
      // A sentence that ends inside a phrase should have ended the phrase.
      if (length > 1 && breaths[from] === 0) passed += 3;
      if (length < 3 && n > 2) continue;
      const cost = best[from].cost + 8 * ((length - size) / size) ** 2 + breaths[end - 1] + passed;
      if (cost < best[end].cost) best[end] = { cost, from };
    }
  }
  const out: string[] = [];
  for (let end = n; end > 0; end = best[end].from) out.unshift(words.slice(best[end].from, end).join(''));
  return out;
}

/** Longer than this many words, a passage is worth learning in parts. */
export const LONG = 25;
/** Longer than this, it is worth asking which of its verses are wanted. */
export const VERY_LONG = 60;
export const wordCount = (text: string): number => wordsOf(text).filter(keyOf).length;

/* ---------- Checking it ---------- */

export interface Recall {
  /** The passage's words in order, each with the dash or space after it; `hit` is false for those the learner missed. */
  words: { text: string; hit: boolean }[];
  correct: number;
  total: number;
}

/** Compares a typed attempt with the passage word by word (longest common subsequence), ignoring case, punctuation and slips of the finger. */
export function compareRecall(typed: string, actual: string): Recall {
  const words = wordsOf(actual);
  const a = words.map(keyOf);
  const t = typed.split(/[\s–—]+|--+/).map(keyOf).filter(Boolean);
  const same = (i: number, j: number) => Boolean(a[i]) && (a[i] === t[j] || wordMatches(t[j], a[i]));
  const n = a.length;
  const m = t.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = same(i, j) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const hit: boolean[] = new Array(n).fill(false);
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (same(i, j)) {
      hit[i] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return scored(words, (i) => hit[i]);
}

/** A token that is only punctuation (a dash) is never counted as missed. */
const scored = (words: string[], hit: (i: number) => boolean): Recall => ({
  words: words.map((text, i) => ({ text, hit: hit(i) || !keyOf(text) })),
  correct: words.filter((w, i) => keyOf(w) && hit(i)).length,
  total: words.filter(keyOf).length,
});

/** The most tiles a learner has to tap for one passage. Past it, a tile holds two words, then three. */
const MOST_TILES = 40;
/** Tiles laid out at a time, besides the two that belong elsewhere in the passage. */
const TILES = 5;

export interface Tile {
  label: string;
  /** What is compared: of two tiles that read the same, either will do. */
  key: string;
}
export interface TapCheck {
  /** The passage cut into what each tile holds, in order. */
  pieces: string[];
  /** The tiles to choose from for each run of pieces, with the place its run starts at. */
  banks: { from: number; to: number; tiles: Tile[] }[];
}

/** The most words written on a tile. One that holds more shows how they begin. */
const ON_TILE = 4;
export function tileOf(piece: string): Tile {
  const words = wordsOf(piece);
  const label = words.slice(0, ON_TILE).join('').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
  return { label: words.length > ON_TILE ? `${label}…` : label, key: keyOf(label) };
}

/** A passage to be put back together by tapping its words in order, a few at a time. */
export function tapCheck(text: string): TapCheck {
  const each = Math.ceil(wordCount(text) / MOST_TILES);
  const pieces: string[] = [];
  let room = 0;
  for (const w of wordsOf(text)) {
    // Punctuation on its own goes with the word before it.
    if (room > 0 || (!keyOf(w) && pieces.length)) pieces[pieces.length - 1] += w;
    else pieces.push(w);
    room = keyOf(w) ? (room > 0 ? room : each) - 1 : room;
  }
  const count = Math.max(1, Math.round(pieces.length / TILES));
  const banks = Array.from({ length: count }, (_, i) => {
    const from = Math.round((i * pieces.length) / count);
    const to = Math.round(((i + 1) * pieces.length) / count);
    const own = pieces.slice(from, to).map(tileOf);
    const others = shuffle([...pieces.slice(0, from), ...pieces.slice(to)]).map(tileOf).filter((t, k, all) => !own.some((o) => o.key === t.key) && all.findIndex((x) => x.key === t.key) === k);
    return { from, to, tiles: shuffle([...own, ...others.slice(0, 2)]) };
  });
  return { pieces, banks };
}

/** How a passage put together by tapping went. A piece is missed if a wrong one was tapped in its place first. */
export const tapped = (pieces: string[], missed: ReadonlySet<number>): Recall => ({
  words: pieces.map((text, i) => ({ text, hit: !missed.has(i) })),
  correct: pieces.length - missed.size,
  total: pieces.length,
});

/** The rating a check has earned. In a dozen words or more, one of them wrong is still knowing it. */
export function suggestFromRecall(correct: number, total: number): Confidence {
  const share = total ? correct / total : 0;
  return share >= 0.95 || (total >= 12 && total - correct === 1) ? 'solid' : share >= 0.7 ? 'shaky' : 'again';
}
