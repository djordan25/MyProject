import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import { recallItems, recallRound, wordMatches } from './recall';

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

  it('forgives case, accents and a slip in a long word, but not a different word', () => {
    expect(wordMatches('Eyewitnesses', 'eyewitnesses')).toBe(true);
    expect(wordMatches('eyewitneses', 'eyewitnesses')).toBe(true);
    expect(wordMatches('Quran', 'Qur’an')).toBe(true);
    expect(wordMatches('canon', 'creed')).toBe(false);
    expect(wordMatches('', 'creed')).toBe(false);
    expect(wordMatches('creeds', 'creed')).toBe(false);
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
