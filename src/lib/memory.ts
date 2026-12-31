import { getQuote, isQuote, MEMORY_SETS, type ShelfId } from '../content/memorize';
import { passagesNow, type Passage } from './passages';
import { parseRef } from './references';
import { shuffle } from './shuffle';
import { spoken } from './spoken';
import { verseText, wordCount } from './verses';

/** The kinds of book a learner can memorize from, in the order they are listed. */
export const SHELVES: { id: ShelfId; label: string }[] = [
  { id: 'bible', label: 'Bible' },
  { id: 'quran', label: 'Quran' },
  { id: 'hadith', label: 'Hadith' },
  { id: 'book', label: 'Other books' },
];

export function shelfOf(ref: string): ShelfId {
  if (isQuote(ref)) return 'book';
  const kind = parseRef(ref)?.kind;
  return kind === 'bible' || kind === 'quran' ? kind : 'hadith';
}

/** Something to memorize, with everything its cards show. */
export interface Memory {
  ref: string;
  shelf: ShelfId;
  /** Its reference, or where a quotation is from. */
  title: string;
  text: string;
  /** Whose translation or summary it is. */
  source?: string;
  /** Who is speaking in a quotation, and of what. */
  about?: string;
  /** For a hadith, whose words are our own summary: what it reports is learned, not how that is put. */
  gist: boolean;
  /** What there is a recording of, if anything. */
  heard?: string;
}

/** Bible and Quran passages verse by verse, from every bundled passage that holds them. */
let byVerse: { all: Record<string, Passage>; verses: Map<string, { text: string; src: string }> } | undefined;
function versesIn(all: Record<string, Passage>) {
  if (byVerse?.all !== all) {
    const verses = new Map<string, { text: string; src: string }>();
    for (const [ref, p] of Object.entries(all)) for (const [n, text] of p.v ?? []) verses.set(verseIn(ref, n), { text, src: p.src });
    byVerse = { all, verses };
  }
  return byVerse.verses;
}

/** One verse of a passage, by its number: "14:6" of "John 14:1-7" is "John 14:6". */
export const verseIn = (ref: string, n: string): string => ref.replace(/\d+:.*$/, n);

/** "John 1:1-3, 14" as its four verses. */
export function versesOf(ref: string): string[] {
  const m = ref.match(/^(.* \d+):(\d+(?:-\d+)?(?:, \d+(?:-\d+)?)*)$/);
  if (!m) return [ref];
  return m[2].split(', ').flatMap((run) => {
    const [from, to = from] = run.split('-').map(Number);
    return Array.from({ length: Math.max(1, to - from + 1) }, (_, i) => `${m[1]}:${from + i}`);
  });
}

/** Verses of one chapter as references, those that follow one another together. */
export function joinVerses(verses: readonly string[]): string[] {
  const runs: { chapter: string; from: number; to: number }[] = [];
  for (const v of verses) {
    const [, chapter, n] = v.match(/^(.*):(\d+)$/)!;
    const last = runs.at(-1);
    if (last && last.chapter === chapter && last.to === Number(n) - 1) last.to++;
    else runs.push({ chapter, from: Number(n), to: Number(n) });
  }
  return runs.map((r) => `${r.chapter}:${r.from}${r.to > r.from ? `-${r.to}` : ''}`);
}

/** The bundled passage under a reference, put together from others if it is only some verses of a longer one. */
export function passageFor(ref: string, all: Record<string, Passage>): Passage | null {
  if (all[ref]) return all[ref];
  const wanted = versesOf(ref);
  const found = wanted.map((v) => versesIn(all).get(v));
  if (!found.length || found.some((f) => !f)) return null;
  return { src: found[0]!.src, v: found.map((f, i) => [wanted[i].replace(/^.* /, ''), f!.text]) };
}

/**
 * A passage as it is learned: without the heading over a psalm, which is no part of what is quoted, and without the closing
 * quotation marks whose other half stands in an earlier verse.
 */
export function asLearned(text: string): string {
  let t = text;
  for (let before = ''; before !== t; ) {
    before = t;
    t = t.replace(/^(?:For the choirmaster\.|To the tune of “[^”]+”|A (?:Psalm|Song|Maskil|Miktam|Prayer) of David\.|When Nathan the prophet[^.]*\.)\s+/, '');
  }
  let open = 0; // “ still to be closed
  let inner = 0; // ‘ still to be closed
  let stray = false; // whether a ’ just now closed nothing, or was an apostrophe
  let out = '';
  for (const [i, c] of [...t].entries()) {
    if (c === '”' && !open) {
      if (stray) out = out.slice(0, -1);
      continue;
    }
    if (c === '“') open++;
    else if (c === '”') open--;
    else if (c === '‘') inner++;
    stray = c === '’' && !inner;
    if (c === '’' && inner && !/\p{L}/u.test(t[i + 1] ?? '')) inner--;
    out += c;
  }
  return out;
}

/** Everything there is to show for something saved, or null if its words are not to be had. */
export function memoryOf(ref: string, all: Record<string, Passage>): Memory | null {
  const shelf = shelfOf(ref);
  if (shelf === 'book') {
    const q = getQuote(ref);
    return q ? { ref, shelf, title: q.cite, text: q.text, about: q.about, gist: false } : null;
  }
  const p = passageFor(ref, all);
  if (!p) return null;
  return { ref, shelf, title: ref, text: p.s ?? asLearned(verseText(p)), source: p.src.replace(/^Quran · /, ''), gist: p.s !== undefined, heard: all[ref] && spoken.passage(ref, p) };
}

/** Whether something saved, perhaps with an older version of the app, is no longer in it. Not known of a passage until the passages have loaded. */
export function isGone(ref: string, all = passagesNow()): boolean {
  return isQuote(ref) ? !getQuote(ref) : all !== undefined && !passageFor(ref, all);
}

/** What to call something saved, before its words have loaded. */
export const memoryTitle = (ref: string): string => getQuote(ref)?.cite ?? ref;

/* ---------- From the words to where they are written ---------- */

const plainWords = (text: string) => new Set(text.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) ?? []);
/** Whether two passages overlap or say so nearly the same that either could be the answer. */
function alike(a: Memory, b: Memory): boolean {
  if (a.title === b.title) return true;
  if (a.shelf === b.shelf && (a.shelf === 'bible' || a.shelf === 'quran')) {
    const own = new Set(versesOf(a.ref));
    if (versesOf(b.ref).some((v) => own.has(v))) return true;
  }
  const [x, y] = [plainWords(a.text), plainWords(b.text)].sort((m, n) => m.size - n.size);
  return x.size > 0 && [...x].filter((w) => y.has(w)).length / x.size > 0.6;
}

/** Four places these words might be from, the right one among them: other things being learned first, then others from the same shelf. Null where there are not three wrong ones. */
export function placesFor(m: Memory, saved: readonly string[], all: Record<string, Passage>): { options: string[]; answer: number } | null {
  const near = MEMORY_SETS.filter((s) => s.shelf === m.shelf);
  const home = near.find((s) => s.items.some((i) => i.ref === m.ref));
  const pool = [saved.filter((r) => shelfOf(r) === m.shelf), home?.items.map((i) => i.ref) ?? [], near.flatMap((s) => s.items.map((i) => i.ref))].flatMap((refs) => shuffle(refs));
  const wrong: Memory[] = [];
  for (const ref of new Set(pool)) {
    const other = ref === m.ref ? null : memoryOf(ref, all);
    if (other && !alike(m, other) && !wrong.some((w) => w.title === other.title)) wrong.push(other);
    if (wrong.length === 3) break;
  }
  if (wrong.length < 3) return null;
  const options = shuffle([m.title, ...wrong.map((w) => w.title)]);
  return { options, answer: options.indexOf(m.title) };
}

/** Whether a passage is long enough to ask which of its verses are wanted. */
export const worthChoosing = (p: Passage, limit: number): boolean => (p.v?.length ?? 0) > 1 && wordCount(verseText(p)) > limit;

/** What is saved of a passage: itself, or some of its verses. */
export function savedWithin(ref: string, saved: readonly string[]): string[] {
  if (saved.includes(ref)) return [ref];
  const own = new Set(versesOf(ref));
  return own.size > 1 ? saved.filter((r) => !isQuote(r) && versesOf(r).every((v) => own.has(v))) : [];
}
