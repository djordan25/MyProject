import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import { ESSENTIALS } from '../content/essentials';
import passages from '../content/data/passages.json';
import { essentialsOf, unitsOf } from './essentials';
import { sentences } from './sentences';
import { segmentCitations } from './references';

const texts = passages as unknown as Record<string, { v?: [string, string][]; note?: string }>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

describe('the essentials of each lesson', () => {
  it('cover every part of every lesson with a few cards that fit a phone', () => {
    expect(Object.keys(ESSENTIALS).sort()).toEqual(topics.map((t) => t.id).sort());
    for (const t of topics) {
      expect(ESSENTIALS[t.id], t.id).toHaveLength(t.lesson.length);
      t.lesson.forEach((_, i) => {
        const at = `${t.id} part ${i}`;
        const cards = essentialsOf(t, i);
        expect(cards.length, at).toBeGreaterThanOrEqual(1);
        expect(cards.length, at).toBeLessThanOrEqual(6);
        for (const c of cards) if ('text' in c) expect(words(c.text), `${at}: ${c.text}`).toBeLessThanOrEqual(70);
      });
    }
  });

  it('still open and close on the words they were picked for', () => {
    for (const t of topics)
      ESSENTIALS[t.id].forEach((picks, i) => {
        const units = unitsOf(t.lesson[i]);
        for (const pick of picks.filter((p) => !p.startsWith('v '))) {
          const m = pick.match(/^(\d+)(?:-(\d+))? (.+)…(.+)$/);
          expect(m, `${t.id} part ${i}: ${pick}`).toBeTruthy();
          const text = (n: string) => ((u) => (u && ('text' in u ? u.text : u.quote)) ?? '')(units[Number(n)]);
          expect(text(m![1]).startsWith(m![3]), `${t.id} part ${i}: ${pick}`).toBe(true);
          expect(text(m![2] ?? m![1]).endsWith(m![4]), `${t.id} part ${i}: ${pick}`).toBe(true);
        }
      });
  });

  it('show only verses that part of the lesson cites, from the bundled text, and none with a textual note', () => {
    for (const t of topics)
      t.lesson.forEach((s, i) => {
        const cited = new Set(s.body.flatMap((b) => segmentCitations(b).map((x) => x.ref)));
        for (const c of essentialsOf(t, i)) {
          if (!('ref' in c)) continue;
          expect(cited.has(c.ref), `${t.id} part ${i}: ${c.ref}`).toBe(true);
          expect(texts[c.ref]?.note, c.ref).toBeUndefined();
          expect(texts[c.ref]?.v?.some(([n]) => n === c.verse), `${c.ref} ${c.verse}`).toBe(true);
        }
      });
  });
});

describe('splitting a paragraph into sentences', () => {
  it('keeps every word, and does not stop at an abbreviation or inside a quotation’s name', () => {
    expect(sentences('E. P. Sanders agreed. “Is it?” He said c. 110 was right. St. Paul did (John 1:1).')).toEqual(['E. P. Sanders agreed.', '“Is it?”', 'He said c. 110 was right.', 'St. Paul did (John 1:1).']);
    for (const t of topics) for (const s of t.lesson) for (const b of s.body) expect(sentences(b).join(' ').replace(/\s+/g, ' ')).toBe(b.replace(/\s+/g, ' ').trim());
  });
});
