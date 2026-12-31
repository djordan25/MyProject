import type { Objection, Topic } from '../content';
import { QUOTES } from '../content/memorize';
import { OTHER_WAYS } from '../content/ways';
import { essentialsOf } from './essentials';
import type { Passage } from './passages';
import { forSpeech } from './speech';
import { verseText } from './verses';

/** The words of everything that is read aloud. Each of these is one recording, so scripts/record-voice.mjs reads them from here too. */
export const spoken = {
  title: (t: Topic) => t.title,
  objection: (o: Pick<Objection, 'objection'>) => `They say: ${o.objection}`,
  prompt: 'How would you answer?',
  answer: (o: Pick<Objection, 'response'>) => `A strong answer. ${o.response}`,
  points: (o: Objection) => `Key points. ${o.keyPoints.join(' ')}`,
  /** The opening of a part of a lesson. */
  idea: (title: string, line: string) => `${title}${/[.?!]$/.test(title) ? '' : '.'} ${line}`,
  sample: 'This is the voice that will read to you.',
  /** A Bible or Quran passage after its reference; a hadith as our summary alone, since its number says nothing to the ear. */
  passage: (ref: string, p: Passage) => p.s ?? `${ref}. ${verseText(p)}`,
};

const ways = (id: string): string[] => (OTHER_WAYS[id] ? [OTHER_WAYS[id].short, OTHER_WAYS[id].ask] : []);

export type Shelf = 'answers' | 'passages' | 'cards';

/** Everything there is to record, each once, as it is said. */
export function recordings(topics: Topic[], passages: Record<string, Passage>): Record<Shelf, string[]> {
  const each = (all: string[]) => [...new Set(all.map(forSpeech))];
  return {
    answers: each([
      spoken.sample, spoken.prompt,
      ...topics.flatMap((t) => [spoken.title(t), ...t.objections.flatMap((o) => [spoken.objection(o), spoken.answer(o), spoken.points(o)])]),
    ]),
    // Lesson by lesson, so that when there are not credits enough for all of them the first ones are whole.
    cards: each([...topics.flatMap((t) => [
      ...t.objections.flatMap((o) => [
        ...ways(o.id),
        ...(o.followUps ?? []).flatMap((f, i) => [f.reply, f.answer, ...ways(`${o.id}.${i}`)]),
      ]),
      ...t.lesson.flatMap((section, i) => [
        ...(section.keyLine ? [spoken.idea(section.heading, section.keyLine)] : []),
        ...essentialsOf(t, i).map((e) => ('text' in e ? e.text : 'quote' in e ? e.quote : passages[e.ref]?.v?.find(([n]) => n === e.verse)?.[1] ?? '')),
      ]),
    ]), ...QUOTES.map((q) => q.text)].filter(Boolean)),
    passages: each(Object.entries(passages).filter(([, p]) => p.s || p.v).map(([ref, p]) => spoken.passage(ref, p))),
  };
}
