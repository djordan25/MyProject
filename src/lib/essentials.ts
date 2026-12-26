import type { LessonSection, Topic } from '../content';
import { ESSENTIALS } from '../content/essentials';
import { pieces } from './lessonSteps';

/**
 * The essentials of a lesson, as reading cards for the feed. Nothing is written for them: each card is a run of
 * sentences, a quotation or a passage that is already in the lesson, picked in src/content/essentials.ts.
 */

/** One sentence of a lesson, or a quotation it sets apart. */
export type Unit = { text: string } | { quote: string; cite: string };

export type Essential =
  | { text: string }
  | { quote: string; cite: string }
  /** One verse of a passage the lesson cites, shown from the bundled text. */
  | { ref: string; verse: string };

/** Full stops that do not end a sentence. */
const ABBREVIATION = /(?:^|[\s(“‘])(?:St|Dr|Mr|Mrs|Ms|Jr|Sr|c|ca|cf|vol|no|v|vv|ch|p|pp|vs|d|b|r|e\.g|i\.e|[A-Z])\.$/;

export function sentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (const m of text.matchAll(/[.!?]+[”’"')\]]*\s+(?=[“‘"'([]*[A-Z0-9])/g)) {
    const end = m.index + m[0].length;
    const s = text.slice(start, end).trim();
    if (ABBREVIATION.test(s)) continue;
    out.push(s);
    start = end;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

/** A part of a lesson as numbered units, in reading order, with the steps of its argument after the text. The key line is left out where it opens a paragraph, because the idea card has said it. */
export function unitsOf(section: LessonSection): Unit[] {
  const key = section.keyLine;
  const steps = (section.argument ?? []).map((text): Unit => ({ text }));
  const body = section.body
    .map((para) => (key && para.startsWith(key) ? para.slice(key.length).replace(/^[\s.,;:—-]+/, '') : para))
    .filter(Boolean)
    .flatMap((para) =>
      pieces(para).flatMap((piece): Unit[] => {
        if (piece.kind === 'quote') return [{ quote: piece.quote, cite: piece.cite }];
        const all = sentences(piece.text);
        return all.map((text, i) => ({ text: i === 0 && piece.lead ? `${piece.lead}: ${text}` : text }));
      }),
    );
  return [...body, ...steps];
}

const PICK = /^(\d+)(?:-(\d+))? (.+)…(.+)$/;
const PASSAGE = /^v (.+) #(.+)$/;

/**
 * Turns one pick into its cards. "3-4 He wrote…of him." is sentences 3 and 4, with the words they open and close on so
 * that a test notices if an edit to the lesson has moved them. "v John 1:1-3 #1:1,1:2" is two verses, a card each.
 */
export function resolve(pick: string, units: Unit[]): Essential[] {
  const passage = pick.match(PASSAGE);
  if (passage) return passage[2].split(',').map((verse) => ({ ref: passage[1], verse }));
  const m = pick.match(PICK);
  if (!m) return [];
  const run = units.slice(Number(m[1]), Number(m[2] ?? m[1]) + 1);
  if (run.length === 1 && 'quote' in run[0]) return [{ ...run[0] }];
  const text = run.map((u) => ('text' in u ? u.text : `“${u.quote}” (${u.cite}).`)).join(' ');
  return text ? [{ text }] : [];
}

/** The reading cards for one part of a lesson. */
export function essentialsOf(topic: Topic, section: number): Essential[] {
  const picks = ESSENTIALS[topic.id]?.[section];
  if (!picks) return [];
  const units = unitsOf(topic.lesson[section]);
  return picks.flatMap((p) => resolve(p, units));
}
