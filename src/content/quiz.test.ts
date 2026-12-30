import { describe, expect, it } from 'vitest';
import { topics } from '.';

// The right answer must not be findable by its length or its place.
const longestIsRight = (q: { options: string[]; answer: number }) =>
  q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length);

describe('quiz banks', () => {
  for (const t of topics) {
    it(`${t.id}: has a large bank with no repeated questions`, () => {
      expect(t.quiz.length).toBeGreaterThanOrEqual(40);
      const seen = new Set<string>();
      for (const q of t.quiz) {
        const key = q.question.trim().toLowerCase();
        expect(seen.has(key), q.id).toBe(false);
        seen.add(key);
      }
      expect(new Set(t.quiz.map((q) => q.id)).size).toBe(t.quiz.length);
    });

    it(`${t.id}: the longest option is not usually the right one`, () => {
      const share = t.quiz.filter(longestIsRight).length / t.quiz.length;
      expect(share).toBeLessThanOrEqual(0.4);
    });
  }

  // In the feed a question turns up on its own, among questions from other lessons.
  it('says who “he” or “she” is', () => {
    const opener = /^(What|Which|Who|Whom|Whose|Why|How|Where|When|In|At|On|Did|Does|According|After|Before|By|For|To|If|The|An?|And|At)$/;
    const named = (q: string) => (q.match(/\p{Lu}[\p{L}’-]*/gu) ?? []).some((w) => !opener.test(w)) || /\b(who|friend|person|people|someone|man|woman|judge|servant|companion|skeptic|scholar|jurist|priest|God)\b/i.test(q);
    const lost = topics.flatMap((t) => t.quiz).filter((q) => /\b(he|him|his|she|her)\b/.test(q.question) && !named(q.question));
    expect(lost.map((q) => `${q.id}: ${q.question}`)).toEqual([]);
  });

  it('across all lessons, length and position give nothing away', () => {
    const all = topics.flatMap((t) => t.quiz);
    expect(all.filter(longestIsRight).length / all.length).toBeLessThanOrEqual(0.3);
    for (let p = 0; p < 4; p++) {
      const share = all.filter((q) => q.answer === p).length / all.length;
      expect(share).toBeGreaterThan(0.15);
      expect(share).toBeLessThan(0.35);
    }
  });
});
