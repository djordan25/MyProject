import type { Objection, Topic } from '../content';
import type { Passage } from './passages';
import { forSpeech } from './speech';
import { verseText } from './verses';

/** The words of everything that is read aloud. Each of these is one recording, so scripts/record-voice.mjs reads them from here too. */
export const spoken = {
  title: (t: Topic) => t.title,
  objection: (o: Objection) => `They say: ${o.objection}`,
  prompt: 'How would you answer?',
  answer: (o: Objection) => `A strong answer. ${o.response}`,
  points: (o: Objection) => `Key points. ${o.keyPoints.join(' ')}`,
  sample: 'This is the voice that will read to you.',
  /** A Bible or Quran passage after its reference; a hadith as our summary alone, since its number says nothing to the ear. */
  passage: (ref: string, p: Passage) => p.s ?? `${ref}. ${verseText(p)}`,
};

export type Shelf = 'answers' | 'passages';

/** Everything there is to record, each once, as it is said. */
export function recordings(topics: Topic[], passages: Record<string, Passage>): Record<Shelf, string[]> {
  const each = (all: string[]) => [...new Set(all.map(forSpeech))];
  return {
    answers: each([
      spoken.sample, spoken.prompt,
      ...topics.flatMap((t) => [spoken.title(t), ...t.objections.flatMap((o) => [spoken.objection(o), spoken.answer(o), spoken.points(o)])]),
    ]),
    passages: each(Object.entries(passages).filter(([, p]) => p.s || p.v).map(([ref, p]) => spoken.passage(ref, p))),
  };
}
