import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import { recallItems, recallRound, sectionOf, wordMatches } from './recall';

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
