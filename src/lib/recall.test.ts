import { describe, expect, it } from 'vitest';
import { getTopic, topics } from '../content';
import { KEY_PASSAGES } from '../content/keyPassages';
import { recallItems, recallRound, sectionOf } from './recall';
import { wordMatches } from './words';

describe('recall practice', () => {
  it('builds sound items for every lesson', () => {
    for (const t of topics) {
      const items = recallItems(t);
      expect(items.length, t.id).toBeGreaterThanOrEqual(4);
      expect(new Set(items.map((r) => r.id)).size, t.id).toBe(items.length);
      for (const r of items) {
        const s = t.lesson.find((x) => x.heading === r.heading)!;
        if (r.kind === 'key') expect(r.before + r.word + r.after).toBe(s.keyLine);
        if (r.kind === 'order') expect(r.steps).toEqual(s.argument);
        if (r.kind === 'verse') {
          expect(r.options).toHaveLength(4);
          expect(s.references).toContain(r.options[r.answer]);
          // No wrong option is the same chapter as any passage the section cites.
          const chapters = (s.references ?? []).map((x) => x.replace(/:.*$/, ''));
          for (const [k, o] of r.options.entries()) if (k !== r.answer) expect(chapters, `${t.id} ${o}`).not.toContain(o.replace(/:.*$/, ''));
        }
      }
    }
  });

  it('asks for a passage only where one fits the key line, and offers no other that does', () => {
    const chapter = (ref: string) => ref.replace(/:.*$/, '');
    for (const [id, parts] of Object.entries(KEY_PASSAGES)) {
      const topic = getTopic(id)!;
      for (const [i, { fits, also = [] }] of Object.entries(parts)) {
        const part = topic.lesson[Number(i)];
        for (const ref of fits) expect(part.references, `${id} ${i}`).toContain(ref);
        const elsewhere = topic.lesson.filter((s) => s !== part).flatMap((s) => s.references ?? []).map(chapter);
        for (const c of also) expect(elsewhere, `${id} ${i}`).toContain(c);
      }
      const verses = recallItems(topic).filter((r) => r.kind === 'verse');
      expect(verses.map((r) => r.id), id).toEqual(Object.keys(parts).map((i) => `recall:${id}:${i}:verse`));
      for (const r of verses) {
        const { fits, also = [] } = parts[Number(r.id.split(':')[2])];
        expect(fits).toContain(r.options[r.answer]);
        for (const [k, o] of r.options.entries()) if (k !== r.answer) expect(also, `${r.id} ${o}`).not.toContain(chapter(o));
      }
    }
    // Every lesson about another faith but Islam has been gone through.
    expect(topics.filter((t) => /^(jw|lds|hin)-/.test(t.id) && !KEY_PASSAGES[t.id])).toEqual([]);
  });

  it('never tells the missing word in the heading, the lesson’s title or the rest of the line', () => {
    const stem = (w: string) => w.toLowerCase().slice(0, 5);
    const words = (s: string) => (s.match(/[\p{L}’'-]+/gu) ?? []).map(stem);
    for (let n = 0; n < 5; n++) {
      for (const t of topics) {
        for (const r of recallItems(t)) if (r.kind === 'key') expect(words(`${r.heading} ${t.title} ${r.before} ${r.after}`), `${r.id} ${r.word}`).not.toContain(stem(r.word));
      }
    }
  });

  it('forgives case, accents and a slip in a long word, but not a different word', () => {
    expect(wordMatches('Eyewitnesses', 'eyewitnesses')).toBe(true);
    expect(wordMatches('eyewitneses', 'eyewitnesses')).toBe(true);
    expect(wordMatches('Quran', 'Qur’an')).toBe(true);
    expect(wordMatches('canon', 'creed')).toBe(false);
    expect(wordMatches('', 'creed')).toBe(false);
    expect(wordMatches('creeds', 'creed')).toBe(false);
  });

  it('does not take the opposite of a word for a slip', () => {
    for (const [a, b] of [['dependent', 'independent'], ['morality', 'immorality'], ['certainty', 'uncertainty'], ['theism', 'atheism'], ['exclusivity', 'inclusivity'], ['decreasing', 'increasing']]) {
      expect(wordMatches(a, b), `${a} for ${b}`).toBe(false);
      expect(wordMatches(b, a), `${b} for ${a}`).toBe(false);
      expect(wordMatches(a, a)).toBe(true);
    }
    expect(wordMatches('indepedent', 'independent')).toBe(true);
    expect(wordMatches('erliability', 'reliability')).toBe(true);
  });

  it('never prints a key line before asking for its missing word', () => {
    for (const t of topics) {
      const round = recallRound([t], { quizLog: {}, quizDue: {} }, 100);
      round.forEach((r, i) => {
        if (r.kind === 'verse') expect(round.slice(i).some((x) => x.kind === 'key' && sectionOf(x) === sectionOf(r)), r.id).toBe(false);
      });
    }
  });

  it('keeps a due item first and a full round, whichever item is due', () => {
    for (const t of topics) {
      const all = recallItems(t);
      for (const { id } of all) {
        const round = recallRound([t], { quizLog: { [id]: 0 }, quizDue: {} }, 8);
        expect(round[0].id).toBe(id);
        expect(round.length, id).toBeGreaterThanOrEqual(Math.min(8, all.length - 1));
      }
    }
  });

  it('asks what is due first, then what has not been tried', () => {
    const t = topics[0];
    const all = recallItems(t);
    const missed = all[all.length - 1].id;
    const round = recallRound([t], { quizLog: { [missed]: 0 }, quizDue: {} }, 3);
    expect(round[0].id).toBe(missed);
    expect(round).toHaveLength(3);
  });
});
