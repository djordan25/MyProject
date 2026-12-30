import type { Topic } from '../content';
import { KEY_PASSAGES } from '../content/keyPassages';
import { questionDue, type Progress } from './progress';
import { dueIn } from './quizDraw';
import { shuffle } from './shuffle';

/**
 * Recall practice: questions answered from memory rather than picked from a list.
 * - key: a key line with one word blanked, typed in.
 * - order: a numbered argument with its steps shuffled, put back in order.
 * - verse: a key line and four passages the lesson cites; pick the one it gives for that point.
 */
export type RecallItem =
  | { kind: 'key'; id: string; heading: string; before: string; word: string; after: string }
  | { kind: 'order'; id: string; heading: string; steps: string[] }
  | { kind: 'verse'; id: string; heading: string; keyLine: string; options: string[]; answer: number };

const STOP = new Set(
  'about above after again against already always another anybody anyone anything because before behind being below between cannot could does doing during every everybody everyone everything first from have having into itself just more most never nobody nothing only other ought over people same should since some somebody someone something still such than that their them then there these they thing things this those through under until very were what when where whether which while whom whose will with without would your yours'.split(' '),
);

/** Words worth blanking: five letters or more, not common words. Each is [start, end] in the line. */
function blankable(line: string): [number, number][] {
  const out: [number, number][] = [];
  for (const m of line.matchAll(/[\p{L}’'-]+/gu)) {
    const w = m[0].replace(/[’'-]+$/, '');
    if (w.length >= 5 && !STOP.has(w.toLowerCase())) out.push([m.index!, m.index! + w.length]);
  }
  return out;
}

/** The stems of a text's words, by which "hallucinate" and "hallucination" are the same. */
const stems = (text: string): string[] => (text.toLowerCase().match(/[\p{L}’'-]+/gu) ?? []).map((w) => w.slice(0, 5));

/** Those of a line's words worth blanking that nothing else on the card tells: neither its heading, its lesson's title nor the rest of the line. */
export function untold(line: string, ...shown: string[]): [number, number][] {
  const told = new Set(stems(shown.join(' ')));
  const own = stems(line);
  return blankable(line).filter(([a, b]) => {
    const [stem] = stems(line.slice(a, b));
    return !told.has(stem) && own.filter((s) => s === stem).length === 1;
  });
}

/** Book and chapter of a citation, so that a wrong option is never the same chapter as the right one. */
const chapterOf = (ref: string) => ref.replace(/:.*$/, '').trim();

/** Every recall item a topic offers. The key-line word is chosen at random among the longest few that the card does not give away. */
export function recallItems(topic: Topic): RecallItem[] {
  const items: RecallItem[] = [];
  topic.lesson.forEach((s, i) => {
    if (s.keyLine) {
      const spots = untold(s.keyLine, s.heading, topic.title).sort((a, b) => b[1] - b[0] - (a[1] - a[0])).slice(0, 3);
      if (spots.length) {
        const [start, end] = spots[Math.floor(Math.random() * spots.length)];
        items.push({
          kind: 'key',
          id: `recall:${topic.id}:${i}:key`,
          heading: s.heading,
          before: s.keyLine.slice(0, start),
          word: s.keyLine.slice(start, end),
          after: s.keyLine.slice(end),
        });
      }
    }
    if (s.argument && s.argument.length >= 3 && new Set(s.argument).size === s.argument.length) {
      items.push({ kind: 'order', id: `recall:${topic.id}:${i}:order`, heading: s.heading, steps: s.argument });
    }
    const cited = s.references ?? [];
    const known = KEY_PASSAGES[topic.id];
    const own = known ? known[i]?.fits ?? [] : cited;
    if (s.keyLine && own.length) {
      const chapters = new Set([...cited.map(chapterOf), ...(known?.[i].also ?? [])]);
      const others = [...new Set(topic.lesson.flatMap((o, j) => (j === i ? [] : o.references ?? [])))].filter(
        (r) => !chapters.has(chapterOf(r)),
      );
      const wrong = shuffle(others).filter((r, k, a) => a.findIndex((x) => chapterOf(x) === chapterOf(r)) === k).slice(0, 3);
      if (wrong.length === 3) {
        const right = own[Math.floor(Math.random() * own.length)];
        const options = shuffle([right, ...wrong]);
        items.push({ kind: 'verse', id: `recall:${topic.id}:${i}:verse`, heading: s.heading, keyLine: s.keyLine, options, answer: options.indexOf(right) });
      }
    }
  });
  return items;
}

/** Lower case, letters only, so that capitals, accents and punctuation do not count against a typed answer. */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

function distance(a: string, b: string): number {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return d[b.length];
}

const TURNS = /^(a|de|dis|ex|il|im|in|ir|non|un)?$/;
/** Whether two words differ only in an opening that turns one into the opposite of the other: "dependent" and "independent", "exclusive" and "inclusive". */
function opposite(a: string, b: string): boolean {
  let same = 0;
  while (same < Math.min(a.length, b.length) && a.at(-1 - same) === b.at(-1 - same)) same++;
  return a !== b && TURNS.test(a.slice(0, a.length - same)) && TURNS.test(b.slice(0, b.length - same));
}

/** Whether a typed word matches, forgiving one slip in a word of six letters or more and two in one of ten or more. */
export function wordMatches(typed: string, word: string): boolean {
  const a = plain(typed);
  const b = plain(word);
  if (!a || opposite(a, b)) return false;
  const slack = b.length >= 10 ? 2 : b.length >= 6 ? 1 : 0;
  return distance(a, b) <= slack;
}

/** The lesson section an item comes from: its id without the kind. */
export const sectionOf = (r: { id: string }): string => r.id.replace(/:[^:]*$/, '');

/** Keeps the first item from each section: "name the passage" prints the key line that "fill the gap" asks for. */
export const onePerSection = (items: RecallItem[]): RecallItem[] =>
  items.filter((r, i) => items.findIndex((x) => sectionOf(x) === sectionOf(r)) === i);

/** Every recall item from these lessons that is due again, missed ones first, then those waiting longest. */
export function dueRecallItems(topics: Topic[], p: Pick<Progress, 'quizLog' | 'quizDue'>, now = Date.now()): RecallItem[] {
  // Only lessons with a due item are built, because pages ask this on every render.
  const ids = new Set(Object.keys(p.quizLog ?? {}).filter((id) => id.startsWith('recall:') && questionDue(p, id, now)).map((id) => id.split(':')[1]));
  return ids.size ? dueIn(topics.filter((t) => ids.has(t.id)).flatMap(recallItems), p, now) : [];
}

/** The due recall items for one round: at most one per section. */
export const dueRecall = (topics: Topic[], p: Pick<Progress, 'quizLog' | 'quizDue'>, now = Date.now()): RecallItem[] =>
  onePerSection(dueRecallItems(topics, p, now));

/** Random order, but where a section has both, its gap comes before the passage item that prints the whole line. */
function gapsFirst(items: RecallItem[]): RecallItem[] {
  const out = shuffle(items);
  out.forEach((r, i) => {
    const j = r.kind === 'verse' ? out.findIndex((x, k) => k > i && x.kind === 'key' && sectionOf(x) === sectionOf(r)) : -1;
    if (j > 0) [out[i], out[j]] = [out[j], out[i]];
  });
  return out;
}

/**
 * A round of recall items: those due for review first, then ones never tried, then the rest; random within each.
 * A section's gap is left for another round if its passage is asked first because it is due.
 */
export function recallRound(topics: Topic[], p: Pick<Progress, 'quizLog' | 'quizDue'>, count: number, now = Date.now()): RecallItem[] {
  const all = topics.flatMap(recallItems);
  const due = gapsFirst(all.filter((r) => questionDue(p, r.id, now)));
  const fresh = gapsFirst(all.filter((r) => p.quizLog?.[r.id] === undefined));
  const rest = gapsFirst(all.filter((r) => p.quizLog?.[r.id] === 1 && !questionDue(p, r.id, now)));
  const shown = new Set<string>();
  return [...due, ...fresh, ...rest]
    .filter((r) => {
      if (r.kind === 'verse') shown.add(sectionOf(r));
      return r.kind !== 'key' || !shown.has(sectionOf(r));
    })
    .slice(0, count);
}
