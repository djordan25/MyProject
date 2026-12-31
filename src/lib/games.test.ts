import { describe, expect, it } from 'vitest';
import { getTopic, topics } from '../content';
import { ARGUMENTS, TIMELINE, VERDICTS } from '../content/games';
import { OTHER_WAYS } from '../content/ways';
import { TRAPS } from '../content/argumentTraps';
import { MORE_ARGUMENTS } from '../content/arguments';
import { shuffle } from './shuffle';
import { argumentsOf, ask, chainOf, drawHand, exchangesOf, gapQuestion, gist, HAND, missesAllowed, snippet } from './games';

describe('game material', () => {
  it('ties every argument to a real topic, with a known verdict and a unique id', () => {
    const verdicts = VERDICTS.map((v) => v.id);
    for (const a of ARGUMENTS) {
      expect(getTopic(a.topicId), a.id).toBeDefined();
      expect(verdicts, a.id).toContain(a.verdict);
      expect(a.why.length, a.id).toBeGreaterThan(20);
    }
    expect(new Set(ARGUMENTS.map((a) => a.id)).size).toBe(ARGUMENTS.length);
  });

  it('has a fair share of each verdict, so no answer is a safe guess', () => {
    for (const v of VERDICTS) expect(ARGUMENTS.filter((a) => a.verdict === v.id).length / ARGUMENTS.length, v.id).toBeGreaterThan(0.2);
  });

  it('ties every timeline event to a real topic, with a unique id and label', () => {
    for (const e of TIMELINE) {
      const lessons = [e.topicId, ...(e.also ?? [])];
      for (const id of lessons) expect(getTopic(id), e.id).toBeDefined();
      expect(new Set(lessons).size, e.id).toBe(lessons.length);
    }
    expect(new Set(TIMELINE.map((e) => e.id)).size).toBe(TIMELINE.length);
    expect(new Set(TIMELINE.map((e) => e.label)).size).toBe(TIMELINE.length);
  });

  it('deals timeline hands whose dates are clearly apart', () => {
    for (let n = 0; n < 50; n++) {
      const years = drawHand(shuffle(TIMELINE)).map((e) => e.year).sort((a, b) => a - b);
      expect(years).toHaveLength(HAND);
      for (let i = 1; i < years.length; i++) expect(years[i] - years[i - 1]).toBeGreaterThanOrEqual(5);
    }
  });

  it('finds a hand wherever there is one, whatever order the events come in', () => {
    const events = [1, 4, 6, 9, 11, 14, 16, 19, 21].map((year) => ({ ...TIMELINE[0], id: `e${year}`, year }));
    for (let n = 0; n < 50; n++) expect(drawHand(shuffle(events))).toHaveLength(HAND);
    expect(drawHand(events.slice(0, 7))).toHaveLength(4);
  });
});

describe('conversation games', () => {
  it('sums up an answer in words of its own, and never stops inside a quotation', () => {
    for (const e of topics.flatMap(exchangesOf)) {
      const g = gist(e);
      expect(g.split('“').length, `${e.id}: ${g}`).toBe(g.split('”').length);
      if (!OTHER_WAYS[e.id]) expect(e.answer.replaceAll('…', ''), e.id).toContain(g.replaceAll('…', '').trim());
    }
  });

  it('takes the opening of an answer in whole sentences', () => {
    expect(snippet('It may. Many historians think these writers spoke loosely of the Arabs as his people, and that is one reading. A third sentence.')).toBe(
      'It may. Many historians think these writers spoke loosely of the Arabs as his people, and that is one reading.',
    );
    expect(snippet('x'.repeat(400)).length).toBeLessThanOrEqual(171);
  });

  it('turns every topic into turns, each with distinct options that include the right one', () => {
    for (const topic of topics) {
      const pool = exchangesOf(topic);
      expect(pool.length, topic.id).toBeGreaterThanOrEqual(topic.objections.length);
      for (const e of pool) {
        const q = ask(e, pool, 3);
        expect(q.options, e.id).toHaveLength(3);
        expect(new Set(q.options).size, e.id).toBe(3);
        expect(q.options[q.answer], e.id).toBe(gist(e));
      }
    }
  });

  it('follows one line of comebacks from an objection', () => {
    const topic = getTopic('islam-outside-writers')!;
    const chain = chainOf(topic.objections[0], topic);
    expect(chain[0].prompt).toBe(topic.objections[0].objection);
    expect(chain.length).toBeGreaterThan(1);
    expect(chain.map((e) => e.depth)).toEqual(chain.map((_, i) => i));
  });

  it('allows two misses in ten at an 80% pass mark', () => {
    expect(missesAllowed(10, 0.8)).toBe(2);
    expect(missesAllowed(5, 0.8)).toBe(1);
  });
});

describe('build the argument', () => {
  const all = argumentsOf(topics);

  it('finds the numbered arguments in the lessons', () => {
    expect(all.length).toBeGreaterThanOrEqual(12);
    for (const a of all) expect(a.steps.length, a.heading).toBeGreaterThanOrEqual(3);
  });

  it('has one in every lesson', () => {
    for (const topic of topics) expect(argumentsOf([topic]).length, topic.id).toBeGreaterThan(0);
  });

  it('removes one step and offers four distinct options, none of them another step of the same argument', () => {
    for (const a of all) {
      for (let n = 0; n < 20; n++) {
        const q = gapQuestion(a, all);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options[q.answer]).toBe(a.steps[q.gap]);
        expect(q.options.filter((o) => a.steps.includes(o))).toHaveLength(1);
      }
    }
  });
});

describe('near misses for build the argument', () => {
  const all = argumentsOf(topics);
  /** The near misses for arguments numbered in a lesson, and for those set out in steps for the game. */
  const WRITTEN = [...TRAPS, ...MORE_ARGUMENTS];

  it('belong to a real argument, with three for every step', () => {
    for (const t of WRITTEN) {
      const arg = all.find((a) => a.topic.id === t.topicId && a.heading === t.heading);
      expect(arg, `${t.topicId}: ${t.heading}`).toBeDefined();
      expect(t.traps, t.heading).toHaveLength(arg!.steps.length);
      for (const step of t.traps) expect(step, t.heading).toHaveLength(3);
    }
    expect(new Set(WRITTEN.map((t) => `${t.topicId}|${t.heading}`)).size).toBe(WRITTEN.length);
  });

  it('never repeat a real step or each other, and give a short reason', () => {
    for (const t of WRITTEN) {
      const arg = all.find((a) => a.topic.id === t.topicId && a.heading === t.heading)!;
      const texts = t.traps.flat().map((x) => x.text);
      expect(new Set(texts).size, t.heading).toBe(texts.length);
      for (const x of t.traps.flat()) {
        expect(arg.steps, x.text).not.toContain(x.text);
        expect(x.why.length, x.text).toBeGreaterThan(15);
        expect(x.why.split(' ').length, x.text).toBeLessThanOrEqual(32);
        expect(`${x.text}${x.why}`).not.toMatch(/['"]/);
      }
    }
  });

  it('do not leave the right step to be found by its length', () => {
    const steps = WRITTEN.flatMap((t) => {
      const arg = all.find((a) => a.topic.id === t.topicId && a.heading === t.heading)!;
      return t.traps.map((list, i) => list.every((x) => x.text.length < arg.steps[i].length));
    });
    expect(steps.filter(Boolean).length / steps.length).toBeLessThanOrEqual(0.25);
  });

  it('are offered as the wrong options, each with its reason', () => {
    for (const t of WRITTEN) {
      const arg = all.find((a) => a.topic.id === t.topicId && a.heading === t.heading)!;
      for (let n = 0; n < 12; n++) {
        const q = gapQuestion(arg, all);
        const offered = t.traps[q.gap].map((x) => x.text);
        q.options.forEach((o, i) => {
          if (i === q.answer) expect(q.whys[i]).toBeUndefined();
          else { expect(offered).toContain(o); expect(q.whys[i]).toBeTruthy(); }
        });
      }
    }
  });
});
