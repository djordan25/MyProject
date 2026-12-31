import { wordsOf, type Recall } from './verses';
import { plain, wordMatches } from './words';

/** A passage being typed into its own blanks. */
export interface Writing {
  /** Its words in order, each with the dash or space after it. */
  words: readonly string[];
  /** The word being typed, or how many there are once the last one is in. */
  at: number;
  /** What has been typed of it. */
  part: string;
  missed: ReadonlySet<number>;
  /** The word just missed, until the next one is in. */
  gave?: number;
  /** All that the field holds. It is never cut short, since phone keyboards lose their way when it is. */
  typed: string;
  /** How much of that went into words already done. */
  done: number;
  /** Whether the learner types only what is missing, and not the first letters that can be seen. */
  short: boolean;
  /** The letter that made up the whole of the word before, if it could be the start of this one instead: the “i” of “I will,” typed as “ill.” */
  spare: string;
}

/** Words that a wrong one is looked for among, in case the learner left one out. */
const AHEAD = 2;

/** On to the next word that has letters. One of a single letter has nothing missing for those who type only that. */
function next(w: Writing, hit: boolean, done: number, short = w.short): Writing {
  let at = w.at + 1;
  while (at < w.words.length && plain(w.words[at]).length < (short ? 2 : 1)) at++;
  return { ...w, at, part: '', done, short, spare: '', missed: hit ? w.missed : new Set(w.missed).add(w.at), gave: hit ? undefined : w.at };
}

export function startWriting(text: string): Writing {
  const words = wordsOf(text);
  return { words, at: words.findIndex((x) => plain(x)), part: '', missed: new Set(), typed: '', done: 0, short: false, spare: '' };
}

/** Whether these are the first letters of a word, or of what is missing from it. */
const begins = (typed: string, word: string) => word.startsWith(typed) || word.slice(1).startsWith(typed);

/** One more character, the last of the first `upTo` in the field. */
function letter(w: Writing, c: string, upTo: number): Writing {
  if (w.at >= w.words.length) return w;
  const word = plain(w.words[w.at]);
  if (/\s/.test(c)) {
    if (!w.part) return { ...w, spare: '' };
    if (wordMatches(w.part, word) || wordMatches(word[0] + w.part, word)) return next(w, true, upTo);
    const mine = plain(w.part);
    // The word before, typed once more after it was shown or passed over.
    const before = plain(w.words.slice(0, w.at).findLast((x) => plain(x)) ?? '');
    if (mine === before || (mine.length > 1 && mine === before.slice(1))) return { ...w, part: '', done: upTo, spare: '' };
    // The right word for a place a little further on: those before it were left out.
    for (let ahead = next(w, false, upTo), n = 0; mine.length > 2 && n < AHEAD && ahead.at < w.words.length; ahead = next(ahead, false, upTo), n++) {
      if (plain(w.words[ahead.at]) === mine) return { ...next(ahead, true, upTo), gave: ahead.gave };
    }
    return next(w, false, upTo);
  }
  if (!plain(c)) return w;
  const joined = !w.part && w.spare && !begins(plain(c), word) && word.slice(1).startsWith(w.spare + plain(c));
  const part = (joined ? w.spare : w.part) + c;
  const mine = plain(part);
  if (mine === word) {
    const after = next(w, true, upTo, false);
    return word.length === 1 && after.at < w.words.length && plain(w.words[after.at]).slice(1).startsWith(word) ? { ...after, spare: word } : after;
  }
  if (word.length > 1 && mine === word.slice(1)) return next(w, true, upTo, true);
  if (word.length === 1) {
    // Its only letter is there to be seen, and may be passed over.
    const after = next(w, true, upTo - 1);
    if (after.at < w.words.length && begins(mine, plain(w.words[after.at]))) return letter(after, c, upTo);
  }
  return { ...w, part };
}

/** What becomes of it once the field holds this. A word is in as soon as its last letter is; one that is wrong is judged at the space after it. */
export function write(w: Writing, typed: string): Writing {
  let same = 0;
  while (same < typed.length && typed[same] === w.typed[same]) same++;
  // Words that are in stay in, whatever is deleted.
  if (same < w.done) return { ...w, typed, done: typed.length, part: '' };
  let now: Writing = { ...w, typed, part: '' };
  for (let i = w.done; i < typed.length; i++) now = letter(now, typed[i], i + 1);
  return now;
}

/** Shows the word that is being typed, which counts as missed. */
export const giveUp = (w: Writing): Writing => next(w, false, w.typed.length);

export const isWritten = (w: Writing): boolean => w.at >= w.words.length;

/** How it went, counted in words. */
export function written(w: Writing): Recall {
  const total = w.words.filter((x) => plain(x)).length;
  return { words: w.words.map((text, i) => ({ text, hit: !w.missed.has(i) })), correct: total - w.missed.size, total };
}

export interface Blank {
  /** Punctuation before the word, its letters, and what comes after them. */
  lead: string;
  core: string;
  tail: string;
}
export function blankOf(word: string): Blank {
  const [, lead, core, tail] = word.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/su)!;
  return { lead, core, tail };
}

/** What to show in the blank of a word: as much of it as has been typed right, and then whatever is wrong. */
export function shownIn(core: string, part: string): { right: string; wrong: string } {
  const word = plain(core);
  const alike = (typed: string) => {
    let n = 0;
    while (n < typed.length && typed[n] === word[n]) n++;
    return n;
  };
  // With the first letter typed again or without it, whichever fits better.
  const [whole, rest] = [plain(part), word[0] + plain(part)];
  const typed = alike(whole) >= alike(rest) ? whole : rest;
  const n = alike(typed);
  let end = 0;
  for (let seen = 0; end < core.length && (seen < n || !plain(core[end])); end++) seen += plain(core[end]).length;
  return { right: core.slice(0, end), wrong: typed.slice(n) };
}
