import { describe, expect, it } from 'vitest';
import {
  compareRecall, firstLetters, firstStep, isCut, phrases, STEPS, suggestFromRecall, tapCheck, tapped, tileOf, verseId, verseText, wordCount, wordsOf,
} from './verses';
import { feedReviews } from './feed';
import { emptyProgress, type Progress } from './progress';
import passages from '../content/data/passages.json';
import type { Passage } from './passages';

const all = passages as unknown as Record<string, Passage>;
const texts = Object.values(all).map((p) => p.s ?? verseText(p));
const JOHN = verseText(all['John 3:16']);

describe('learning a passage', () => {
  it('reduces words to first letters, keeping punctuation', () => {
    expect(firstLetters('For God so loved the world, that He gave…')).toBe('F__ G__ s_ l____ t__ w____, t___ H_ g___…');
  });

  it('cuts down more words at each step, and none comes back', () => {
    const n = wordsOf(JOHN).length;
    for (let turn = 0; turn < 8; turn++) {
      let before: number[] = [];
      for (const step of STEPS) {
        const now = Array.from({ length: n }, (_, i) => i).filter((i) => isCut(i, step, turn));
        expect(now).toEqual(expect.arrayContaining(before));
        before = now;
      }
      const cut = (step: 'some' | 'most') => Array.from({ length: n }, (_, i) => i).filter((i) => isCut(i, step, turn)).length / n;
      expect(cut('some')).toBeGreaterThan(0.2);
      expect(cut('some')).toBeLessThan(0.45);
      expect(cut('most')).toBeGreaterThan(0.55);
      expect(before).toHaveLength(n);
    }
    expect(isCut(0, 'read')).toBe(false);
  });

  it('starts with as little help as the last rating earned', () => {
    expect([undefined, 'again', 'shaky', 'solid', 'teach'].map((l) => firstStep(l as never))).toEqual(['read', 'read', 'letters', 'recall', 'recall']);
  });

  it('parts every bundled passage into phrases that are a few words each and give the passage back', () => {
    for (const text of texts) {
      const parts = phrases(text);
      const words = wordsOf(text);
      expect(parts.join('')).toBe(words.join(''));
      expect(parts.length, text).toBeLessThanOrEqual(13);
      if (parts.length > 1) for (const p of parts) expect(wordsOf(p).length, p).toBeGreaterThanOrEqual(3);
    }
    expect(phrases(JOHN)).toEqual(['For God so loved the world ', 'that He gave His one and only Son, ', 'that everyone who believes in Him shall not perish ', 'but have eternal life.']);
  });
});

describe('checking a passage', () => {
  it('scores typed recall word by word, ignoring case, punctuation and slips of the finger', () => {
    const actual = 'In the beginning God created the heavens and the earth.';
    const r = compareRecall('in the beginning god made the heavens and earth', actual);
    expect(r.total).toBe(10);
    expect(r.correct).toBe(8);
    expect(r.words.filter((w) => !w.hit).map((w) => w.text.trim())).toEqual(['created', 'the']);
    expect(compareRecall('in the begining god creatd the heavens and the earth', actual).correct).toBe(10);
  });

  it('calls it solid with every word, or all but one of a dozen or more', () => {
    expect([[10, 10], [9, 10], [11, 12], [8, 10], [3, 10], [0, 0]].map(([a, b]) => suggestFromRecall(a, b))).toEqual(['solid', 'shaky', 'solid', 'shaky', 'again', 'again']);
  });

  it('takes a dash for the end of a word, however it is typed', () => {
    const text = 'Touch Me and see—for a spirit does not — as you see — have flesh';
    for (const typed of [text, 'touch me and see for a spirit does not as you see have flesh', 'touch me and see--for a spirit does not - as you see - have flesh']) {
      const r = compareRecall(typed, text);
      expect([r.correct, r.total], typed).toEqual([14, 14]);
      expect(r.words.every((w) => w.hit)).toBe(true);
      expect(r.words.map((w) => w.text).join('')).toBe(text);
    }
  });

  it('lays out every bundled passage in tiles that can be tapped from the first word to the last', () => {
    for (const text of texts) {
      const { pieces, banks } = tapCheck(text);
      expect(pieces.join('')).toBe(wordsOf(text).join(''));
      expect(pieces.length, text).toBeLessThanOrEqual(40);
      expect(banks[0].from).toBe(0);
      expect(banks.at(-1)!.to).toBe(pieces.length);
      banks.forEach((b, i) => {
        if (i) expect(b.from).toBe(banks[i - 1].to);
        const wanted = pieces.slice(b.from, b.to).map((x) => tileOf(x).key);
        const there = b.tiles.map((t) => t.key);
        expect(b.tiles.every((t) => t.label && t.key)).toBe(true);
        // Each piece has a tile of its own, and what is left over could not be taken for one of them.
        for (const w of wanted) expect(there.splice(there.indexOf(w), there.includes(w) ? 1 : 0), text).toEqual([w]);
        expect(there.some((k) => wanted.includes(k)), text).toBe(false);
        expect(there.length).toBeLessThanOrEqual(2);
      });
    }
  });

  it('counts a word tapped wrongly first as missed', () => {
    const { pieces } = tapCheck(JOHN);
    const r = tapped(pieces, new Set([2]));
    expect([r.correct, r.total]).toEqual([pieces.length - 1, pieces.length]);
    expect(r.words[2]).toEqual({ text: 'so ', hit: false });
    expect(wordCount(JOHN)).toBe(pieces.length);
  });
});

describe('memorizing in the feed', () => {
  it('brings a due passage into the feed, and leaves it out once it is not due', () => {
    const p: Progress = { ...emptyProgress(), verses: ['John 14:6'] };
    expect(feedReviews(p, null)).toMatchObject([{ kind: 'recite', ref: 'John 14:6' }]);
    const id = verseId('John 14:6');
    const later: Progress = { ...p, drills: { [id]: 'got' }, review: { [id]: { due: Date.now() + 5 * 864e5, streak: 2 } } };
    expect(feedReviews(later, null)).toEqual([]);
  });
});
