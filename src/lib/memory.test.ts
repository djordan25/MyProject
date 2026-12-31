import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import passages from '../content/data/passages.json';
import { getQuote, isQuote, MEMORY_SETS, QUOTES, quoteRef, quotesIn, SET_FOR } from '../content/memorize';
import { citeCard, memoryCards, reciteCard, returned, wasRight, type Card } from './cards';
import { isGone, joinVerses, memoryOf, passageFor, placesFor, savedWithin, shelfOf, versesOf } from './memory';
import type { Passage } from './passages';

const all = passages as unknown as Record<string, Passage>;
const items = MEMORY_SETS.flatMap((s) => s.items.map((i) => ({ ...i, shelf: s.shelf })));

describe('what there is to memorize', () => {
  it('has the words of everything offered, each once and on its own shelf', () => {
    expect(new Set(items.map((i) => i.ref)).size).toBe(items.length);
    for (const { ref, shelf, about } of items) {
      const m = memoryOf(ref, all);
      expect(m, ref).not.toBeNull();
      expect(shelfOf(ref), ref).toBe(shelf);
      expect(m!.text.length, ref).toBeGreaterThan(10);
      expect(m!.gist, ref).toBe(shelf === 'hadith');
      expect(Boolean(about), ref).toBe(shelf !== 'bible');
      if (shelf === 'bible') expect(all[ref].src, ref).toContain('Berean');
      if (shelf === 'quran') expect(all[ref].src, ref).toContain('Pickthall');
    }
  });

  it('quotes other books word for word as their lessons do', () => {
    expect(new Set(QUOTES.map((q) => q.id)).size).toBe(QUOTES.length);
    for (const q of QUOTES) {
      const topic = topics.find((t) => t.id === q.topicId);
      expect(topic, q.id).toBeDefined();
      const said = topic!.lesson.flatMap((s) => [s.keyLine ?? '', ...s.body]).join('\n');
      expect(said.includes(q.text), `${q.id} in ${q.topicId}`).toBe(true);
      expect(quotesIn(`“${q.text}” and so on`).map((x) => x.quote.id), q.id).toContain(q.id);
      expect(q.text.length, q.id).toBeLessThan(260);
    }
    for (const title of Object.values(SET_FOR)) expect(MEMORY_SETS.some((s) => s.title === title), title).toBe(true);
    expect(isQuote(quoteRef(QUOTES[0])) && getQuote(quoteRef(QUOTES[0]))).toBe(QUOTES[0]);
  });

  it('finds the end of a quotation in a lesson, after what closes it', () => {
    const [q] = QUOTES;
    const text = `It says, “${q.text}” Then more.`;
    expect(text.slice(quotesIn(text)[0].end)).toBe(' Then more.');
    expect(quotesIn('Nothing quoted here.')).toEqual([]);
  });
});

describe('verses out of a passage', () => {
  it('takes a reference apart and puts it together again', () => {
    expect(versesOf('1 Corinthians 15:3-4, 14')).toEqual(['1 Corinthians 15:3', '1 Corinthians 15:4', '1 Corinthians 15:14']);
    expect(versesOf('Sahih Muslim 8')).toEqual(['Sahih Muslim 8']);
    expect(joinVerses(['Acts 8:35', 'Acts 8:36', 'Acts 8:38'])).toEqual(['Acts 8:35-36', 'Acts 8:38']);
    expect(joinVerses([])).toEqual([]);
  });

  it('gives some verses of a longer passage their own words, and nothing for a verse that is not bundled', () => {
    expect(all['Acts 8:27-28']).toBeUndefined();
    const p = passageFor('Acts 8:27-28', all)!;
    expect(p.v).toEqual(all['Acts 8:26-39'].v!.slice(1, 3));
    expect(memoryOf('Acts 8:27-28', all)).toMatchObject({ title: 'Acts 8:27-28', shelf: 'bible', heard: undefined });
    expect(passageFor('Acts 8:37', all)).toBeNull();
    expect(memoryOf('Numbers 99:1', all)).toBeNull();
    expect(memoryOf('quote:nothing', all)).toBeNull();
  });

  it('leaves out a psalm’s heading and a quotation mark that closes nothing', () => {
    expect(memoryOf('Psalm 19:1', all)!.text).toMatch(/^The heavens declare/);
    expect(memoryOf('Psalm 22:1', all)!.text).toMatch(/^My God, my God/);
    expect(memoryOf('Psalm 51:1-4', all)!.text).toMatch(/^Have mercy on me/);
    expect(memoryOf('John 10:30', all)!.text).toBe('I and the Father are one.');
    expect(memoryOf('John 20:28', all)!.text).toBe('Thomas replied, “My Lord and my God!”');
    expect(memoryOf('1 Kings 20:6', all)!.text).toMatch(/precious to you\.$/);
    // The stray one is not always the last.
    expect(memoryOf('John 10:30-33', all)!.text).toMatch(/^I and the Father are one\. At this.*declare Yourself to be God\.”$/);
    for (const ref of Object.keys(all).filter((r) => all[r].v)) {
      let open = 0;
      for (const c of memoryOf(ref, all)!.text) {
        open += c === '“' ? 1 : c === '”' ? -1 : 0;
        expect(open, ref).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('knows what was saved from an older version and is gone', () => {
    expect(isGone('quote:gone')).toBe(true);
    expect(isGone(quoteRef(QUOTES[0]))).toBe(false);
    expect(isGone('Philippians 4:13', all)).toBe(true);
    expect(isGone('Philippians 4:13', undefined)).toBe(false); // until the passages are there
    expect(isGone('John 1:2', all)).toBe(false);
  });

  it('knows what is saved of a passage', () => {
    const saved = ['John 1:1', 'John 1:14', 'Sahih Muslim 8', 'quote:snow'];
    expect(savedWithin('John 1:1-3', saved)).toEqual(['John 1:1']);
    expect(savedWithin('John 1:1', saved)).toEqual(['John 1:1']);
    expect(savedWithin('John 1:2', saved)).toEqual([]);
    expect(savedWithin('Sahih Muslim 8', saved)).toEqual(['Sahih Muslim 8']);
  });
});

describe('from the words to the place', () => {
  it('offers four places for everything there is to learn, one of them right and none that also fits', () => {
    for (const { ref } of items) {
      const m = memoryOf(ref, all)!;
      const places = placesFor(m, [], all);
      expect(places, ref).not.toBeNull();
      expect(new Set(places!.options).size, ref).toBe(4);
      expect(places!.options[places!.answer], ref).toBe(m.title);
    }
    // John 1:1-3 holds the words of John 1:1.
    const m = memoryOf('John 1:1', all)!;
    for (let i = 0; i < 20; i++) expect(placesFor(m, ['John 1:1-3', 'John 3:16'], all)!.options).not.toContain('John 1:1-3');
  });

  it('asks for a place only once another passage has come between', () => {
    const them = ['John 3:16', 'John 14:6', 'Romans 5:8'].map((ref) => {
      const m = memoryOf(ref, all)!;
      return { said: reciteCard(ref), cited: citeCard(m, placesFor(m, [], all)!) };
    });
    expect(memoryCards(them).map((c) => c.key)).toEqual(['m:John 3:16', 'm:John 14:6', 'c:John 3:16', 'm:Romans 5:8', 'c:John 14:6', 'c:Romans 5:8']);
    expect(memoryCards([{ said: reciteCard('John 3:16') }]).map((c) => c.kind)).toEqual(['recite']);
    expect(memoryCards([])).toEqual([]);
    const back = returned(them[0].cited as Card);
    expect(back.kind === 'cite' && wasRight(back, back.answer) && back.options[back.answer]).toBe('John 3:16');
  });
});
