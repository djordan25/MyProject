import { describe, expect, it } from 'vitest';
import passages from '../content/data/passages.json';
import { QUOTES } from '../content/memorize';
import { memoryOf } from './memory';
import type { Passage } from './passages';
import { keyOf } from './verses';
import { plain } from './words';
import { blankOf, giveUp, isWritten, shownIn, startWriting, write, written, type Writing } from './writeIn';

const all = passages as unknown as Record<string, Passage>;
const TEXT = 'I and the Father are one—even so, He said, “I am.”';

/** Types it one key at a time, as a hand does. */
const type = (typed: string, w: Writing | string) => {
  let now = typeof w === 'string' ? startWriting(w) : w;
  for (const c of typed) now = write(now, now.typed + c);
  return now;
};
const missed = (w: Writing) => [...w.missed].map((i) => blankOf(w.words[i]).core);

describe('typing a passage into its blanks', () => {
  it('takes whole words, or only the letters that are missing, with or without spaces', () => {
    for (const typed of [
      'I and the Father are one even so He said I am', 'iandthefatherareoneevensohesaidiam', 'I and the Father are one—even so, He said, “I am.”',
      'nd he ather re ne ven o e aid m', 'ndheatherreneveno' + 'eaidm', 'i nd the ather are ne even so e said i am',
    ]) {
      const w = type(typed, TEXT);
      expect([isWritten(w), missed(w)], typed).toEqual([true, []]);
      expect(written(w).words.map((x) => x.text).join('')).toBe(TEXT);
      expect([written(w).correct, written(w).total]).toEqual([12, 12]);
    }
    // Pasted or dictated, it comes all at once.
    expect(missed(write(startWriting(TEXT), 'I and the Father are one even so he said I am'))).toEqual([]);
  });

  it('goes on as soon as a word is in, and judges a wrong one at the space', () => {
    let w = type('i and th', TEXT);
    expect([w.words[w.at], w.part]).toEqual(['the ', 'th']);
    w = type('is', w);
    expect(shownIn('the', w.part)).toEqual({ right: 'th', wrong: 'is' });
    expect(missed(w)).toEqual([]);
    w = type(' ', w);
    expect([missed(w), w.words[w.at], w.words[w.gave!]]).toEqual([['the'], 'Father ', 'the ']);
    w = type('father', w);
    expect(w.gave).toBeUndefined();
  });

  it('knows what is meant after a word of one letter, whose only letter is there to be seen', () => {
    for (const typed of ['i will', 'iwill', 'ill', 'will']) expect(missed(type(`${typed} go `, 'I will go')), typed).toEqual([]);
    for (const typed of ['a man', 'aman', 'an', 'man']) expect(missed(type(`${typed} came `, 'A man came')), typed).toEqual([]);
  });

  it('lets letters be deleted, but not words that are in', () => {
    let w = type('i and thx', TEXT);
    w = write(w, 'i and th');
    expect(w.part).toBe('th');
    w = write(w, 'i and the');
    expect(w.words[w.at]).toBe('Father ');
    w = write(w, 'i an');
    expect([w.words[w.at], w.part, missed(w)]).toEqual(['Father ', '', []]);
    expect(missed(type('father are one even so he said i am', w))).toEqual([]);
  });

  it('forgives a slip in a longer word, and finds its place after one left out', () => {
    expect(type('in the begining god creatd', 'In the beginning God created').part).toBe('creatd'); // no space after it yet
    expect(missed(type('in the begining god creatd ', 'In the beginning God created'))).toEqual([]);
    expect(missed(type('for loved the world ', 'For God so loved the world'))).toEqual(['God', 'so']);
    expect(missed(type('for the such ', 'For God so loved the world'))).toEqual(['God', 'so']);
  });

  it('shows a word that is asked for, and counts it as missed', () => {
    const w = giveUp(type('i and t', TEXT));
    expect([missed(w), w.words[w.at], w.part]).toEqual([['the'], 'Father ', '']);
    // Typed after all, it is not taken for the next one.
    expect(missed(type('the father are one ', w))).toEqual(['the']);
    expect(missed(type('he father are one ', w))).toEqual(['the']);
    expect(missed(type('ake a new heart ', 'Take a new heart'))).toEqual([]);
    let end = w;
    while (!isWritten(end)) end = giveUp(end);
    expect(written(end).correct).toBe(2);
  });

  it('fills a blank with what is right and then what is wrong', () => {
    expect(shownIn('loved', '')).toEqual({ right: 'l', wrong: '' });
    expect(shownIn('loved', 'lov')).toEqual({ right: 'lov', wrong: '' });
    expect(shownIn('loved', 'ov')).toEqual({ right: 'lov', wrong: '' });
    expect(shownIn('loved', 'lik')).toEqual({ right: 'l', wrong: 'ik' });
    expect(shownIn('Lord’s', 'ords')).toEqual({ right: 'Lord’s', wrong: '' });
    expect(shownIn('eerie', 'er')).toEqual({ right: 'eer', wrong: '' });
  });

  it('can be done for everything there is to memorize', () => {
    const texts = [...Object.keys(all).filter((r) => all[r].v).map((r) => memoryOf(r, all)!.text), ...QUOTES.map((q) => q.text)];
    for (const text of texts) {
      const start = startWriting(text);
      for (const word of start.words) expect(Boolean(plain(word)), `${word} in ${text}`).toBe(Boolean(keyOf(word)));
      expect(start.words.map((x) => { const { lead, core, tail } = blankOf(x); return lead + core + tail; }).join('')).toBe(text.trim());
      for (const typed of [text, start.words.map((x) => plain(x).slice(1)).join(' ')]) {
        const w = write(start, typed);
        expect([isWritten(w), w.missed.size], text).toEqual([true, 0]);
      }
    }
  });
});
