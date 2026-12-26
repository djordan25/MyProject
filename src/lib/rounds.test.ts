import { beforeEach, describe, expect, it } from 'vitest';
import { getTopic, getTrack, topics, topicsInTrack, type Topic } from '../content';
import { TIMELINE } from '../content/games';
import { asks, nextOpen, placed, record, recallCard, returned, rootOf, suggestFromPoints, wasRight, type Answer, type Card, type CardOf } from './cards';
import { newAwards } from './awards';
import { drawExam, examLessons } from './exam';
import { orderedTopics } from './profile';
import { currentProgress, emptyProgress, progress, type Progress } from './progress';
import { recallItems, wordMatches } from './recall';
import { begunIn, buildRound, challengeRound, draw, drawObjections, drillCards, dueCards, mapRound, memoryRound, mixedRound, quizRound, sortRound, timelineRound, volleyRound, volleyScore } from './rounds';
import { buildDueSession } from './session';

const DAY = 864e5;
const path = orderedTopics('skeptic');
/** Someone who has read the first `n` lessons of the path. */
const after = (n: number): Progress => ({ ...emptyProgress(), lessonsRead: Object.fromEntries(path.slice(0, n).map((t) => [t.id, true])) });
const lessonsOf = (cards: Card[]) => new Set(cards.flatMap((c) => ('topicId' in c && c.topicId ? [c.topicId] : [])));
const eventsOf = (c: Card) => c.key.slice(2).split(',').map((id) => TIMELINE.find((e) => e.id === id)!);
const times = (n: number, f: () => void) => Array.from({ length: n }, f);

/** The right answer to any card. */
export const good = (c: Card): Answer => {
  switch (c.kind) {
    case 'objection': case 'recite': return 'solid';
    case 'judge': return c.verdict;
    case 'gap': return c.word;
    case 'order': return c.items.map((_, i) => i).join();
    case 'choice': case 'verse': case 'reply': case 'build': case 'place': return c.answer;
    default: throw new Error(c.kind);
  }
};

const GAMES = { sort: sortRound, build: buildRound, map: mapRound, timeline: timelineRound };

describe('what a round draws on', () => {
  it('stays inside the lessons begun once they hold enough', () => {
    const p = after(20);
    const begun = new Set(path.slice(0, 20).map((t) => t.id));
    times(20, () => {
      for (const [name, make] of Object.entries(GAMES)) {
        const cards = make(path, p);
        for (const id of name === 'timeline' ? cards.flatMap(eventsOf).map((e) => e.topicId) : lessonsOf(cards)) expect(begun, name).toContain(id);
      }
      expect(sortRound(path, p)).toHaveLength(8);
      expect(buildRound(path, p)).toHaveLength(6);
      expect(mapRound(path, p)).toHaveLength(8);
      expect(timelineRound(path, p)).toHaveLength(3);
    });
  });

  it('gives anyone a round at any point on the path, reaching ahead only as far as it must', () => {
    for (let n = 0; n <= path.length; n++) {
      const p = after(n);
      for (const [name, make] of Object.entries(GAMES)) {
        const cards = make(path, p);
        expect(cards.length, `${name} after ${n}`).toBeGreaterThanOrEqual(name === 'timeline' ? 1 : name === 'build' ? 4 : 5);
        expect(new Set(cards.map((c) => c.key)).size, name).toBe(cards.length);
      }
    }
    // One lesson in: its own arguments are all there, and the others come from the very next lesson.
    const [first, second] = path;
    const seen = lessonsOf(sortRound(path, after(1)));
    expect([...seen].sort()).toEqual([first.id, second.id].sort());
  });

  it('starts with the first lesson of whichever path the learner is on', () => {
    expect(begunIn(orderedTopics('muslim'), emptyProgress()).map((t) => t.id)).toEqual([orderedTopics('muslim')[0].id]);
    const islam = topicsInTrack(getTrack('islam')!);
    expect(begunIn(islam, after(3))).toEqual([islam[0]]);
    expect(begunIn(path, after(3))).toEqual(path.slice(0, 3));
  });

  it('never draws the same thing twice, even where two lessons share it', () => {
    const shared = draw([path[0], path[1]], after(2), () => ['a', 'b', 'c'], 8, 5, (x) => x);
    expect(shared.sort()).toEqual(['a', 'b', 'c']);
    times(30, () => {
      const places = mapRound(path, after(30)).map((c) => (c as CardOf<'place'>).options[(c as CardOf<'place'>).answer]);
      expect(new Set(places).size).toBe(places.length);
      const events = timelineRound(path, after(30)).flatMap(eventsOf);
      expect(new Set(events).size).toBe(events.length);
    });
  });
});

describe('the cards themselves', () => {
  const everyKind = (): Card[] => [
    ...topics.flatMap((t) => [...recallItems(t).map(recallCard), ...volleyRound(t), ...drillCards(t.objections.map((objection) => ({ objection, topic: t })), true)]),
    ...sortRound(path, after(99)), ...buildRound(path, after(99)), ...mapRound(path, after(99)), ...timelineRound(path, after(99)), ...quizRound(topics.flatMap((t) => t.quiz), 200, emptyProgress()),
  ];

  it('each count their own right answer as right, and anything else as wrong', () => {
    for (const c of everyKind()) {
      expect(asks(c), c.key).toBe(true);
      expect(wasRight(c, good(c)), c.key).toBe(true);
      expect(wasRight(c, undefined), c.key).toBe(false);
      if ('options' in c) {
        expect(new Set(c.options).size, c.key).toBe(c.options.length);
        c.options.forEach((_, i) => expect(wasRight(c, i), c.key).toBe(i === c.answer));
        expect(wasRight(c, -1), c.key).toBe(false);
      }
      if (c.kind === 'gap') expect([wasRight(c, ''), wordMatches('', c.word)]).toEqual([false, false]);
      if (c.kind === 'order') {
        expect(c.shown.join(), c.key).not.toBe(good(c));
        expect([...c.shown].sort()).toEqual(c.items.map((_, i) => i));
        expect(wasRight(c, c.shown.join()), c.key).toBe(false);
      }
    }
  });

  it('never offer the same words twice among their options', () => {
    const p = after(65);
    times(8, () => {
      const all = [...Object.values(GAMES).flatMap((make) => make(path, p)), ...path.flatMap(volleyRound), ...memoryRound(path, 400, p), ...quizRound(path.flatMap((t) => t.quiz), 2000, p), ...challengeRound(path)];
      for (const c of all) if ('options' in c) expect(new Set(c.options).size, c.key).toBe(c.options.length);
    });
  });

  it('put dates in order and say how long passed between them', () => {
    times(20, () => {
      for (const c of timelineRound(path, after(99)) as CardOf<'order'>[]) {
        const events = eventsOf(c);
        expect(c.items.map((x) => x.text)).toEqual(events.map((e) => e.label));
        expect(events.map((e) => e.year)).toEqual(events.map((e) => e.year).sort((a, b) => a - b));
        expect(c.items[0].note).toBe(events[0].when);
        expect(c.items[1].note).toMatch(/ · [\d,]+ years later$/);
      }
    });
  });

  it('count how many things were put in the right place', () => {
    const c = timelineRound(path, after(99))[0] as CardOf<'order'>;
    expect(placed(c, '0,1,2,3,4')).toBe(5);
    expect(placed(c, '1,0,2,3,4')).toBe(3);
    expect(placed(c, '4,0,1,2,3')).toBe(0);
    expect(placed(c, '')).toBe(0);
  });

  it('come back with their options in a new order and the same right one', () => {
    const c = quizRound(topics[0].quiz, 1, emptyProgress())[0] as CardOf<'choice'>;
    const back = returned(c) as CardOf<'choice'>;
    expect(back.options[back.answer]).toBe(c.options[c.answer]);
    expect(back.options).not.toEqual(c.options);
  });
});

describe('moving through a round', () => {
  it('goes on to the next card still to do, over those already done', () => {
    expect(nextOpen([true, false, false], 0)).toBe(1);
    expect(nextOpen([true, true, true, false, true], 0)).toBe(3);
    // Nothing after it is left: the end of the round, even with some left before it.
    expect(nextOpen([false, true, true], 1)).toBe(3);
    expect(nextOpen([false, false], 1)).toBe(2);
  });
});

describe('conversations', () => {
  const topic = getTopic('existence-of-god')!;

  it('follow each objection with the comebacks to it, each with an id of its own', () => {
    const cards = drillCards(topic.objections.map((objection) => ({ objection, topic })), true) as CardOf<'objection'>[];
    expect(cards.length).toBeGreaterThan(topic.objections.length);
    cards.forEach((c, i) => {
      expect(topic.objections.map((o) => o.id)).toContain(rootOf(c.id));
      if (c.after) expect(cards[i - 1].says).toBe(c.after);
      else expect(c.points.length).toBeGreaterThan(0);
    });
    expect(drillCards(topic.objections.map((objection) => ({ objection, topic })), false)).toHaveLength(topic.objections.length);
  });

  it('ask a challenge’s comebacks with the objection they answer', () => {
    const section = getTrack('foundations')!.sections[0].topicIds.map((id) => getTopic(id)!);
    const cards = challengeRound(section) as CardOf<'reply'>[];
    expect(cards).toHaveLength(10);
    for (const c of cards) {
      expect(c.options).toHaveLength(4);
      expect(Boolean(c.earlier)).toBe(c.comeback);
    }
    for (const c of volleyRound(topic) as CardOf<'reply'>[]) expect([c.options.length, c.earlier]).toEqual([3, undefined]);
  });

  it('score a rally by the run and the time left, and start the run again after a miss', () => {
    const hit = (left = 0) => ({ right: true, left });
    const miss = { right: false, left: 0 };
    expect(volleyScore([])).toEqual({ score: 0, combo: 0, best: 0 });
    expect(volleyScore([hit()])).toEqual({ score: 10, combo: 1, best: 1 });
    expect(volleyScore([hit(1)]).score).toBe(15);
    expect(volleyScore([hit(), hit(), hit()])).toEqual({ score: 10 + 13 + 15, combo: 3, best: 3 });
    expect(volleyScore([hit(), hit(), miss, hit()])).toEqual({ score: 33, combo: 1, best: 2 });
    expect(volleyScore(Array.from({ length: 9 }, () => hit())).score).toBe(10 + 13 + 15 + 18 + 20 * 5);
  });
});

describe('practice and reviews', () => {
  const NOW = 100 * DAY;
  const pool = path.slice(0, 6).flatMap((topic) => topic.objections.map((objection) => ({ objection, topic })));
  const rated = (ids: string[], due: number): Progress => ({
    ...emptyProgress(), drills: Object.fromEntries(ids.map((id) => [id, 'got'])), review: Object.fromEntries(ids.map((id) => [id, { due, streak: 1 }])),
  });
  const ids = pool.map((d) => d.objection.id);

  it('take up to half a round from what is due and give the rest to what is new', () => {
    const p = rated(ids.slice(0, 10), NOW - DAY);
    const got = drawObjections(pool, 6, p, NOW).map((d) => d.objection.id);
    expect(got).toHaveLength(6);
    expect(got.filter((id) => p.drills[id])).toHaveLength(3);
  });

  it('fill a round with what is due soonest when nothing is new', () => {
    const p = rated(ids, NOW + 9 * DAY);
    p.review[ids[4]] = { due: NOW + DAY, streak: 1 };
    const got = drawObjections(pool, 5, p, NOW).map((d) => d.objection.id);
    expect(got).toHaveLength(5);
    expect(got).toContain(ids[4]);
    expect(drawObjections(pool.slice(0, 2), 5, p, NOW)).toHaveLength(2);
  });

  it('turn everything in a review round into a card', () => {
    const t: Topic = path[1];
    const past = { due: NOW - DAY, streak: 1 };
    const asked = [...t.quiz.slice(0, 4), ...recallItems(t).slice(0, 2)].map((x) => x.id);
    const p = { ...rated(t.objections.map((o) => o.id), NOW - DAY), quizLog: Object.fromEntries(asked.map((id) => [id, 1])), quizDue: Object.fromEntries(asked.map((id) => [id, past])) };
    const s = buildDueSession([t], p, NOW);
    expect(dueCards(s)).toHaveLength(s.drills.length + s.recall.length + s.quiz.length);
    expect(dueCards(s).every((c) => asks(c) && 'id' in c && c.id)).toBe(true);
  });

  it('keep a gap ahead of the passage that would give it away', () => {
    times(20, () => {
      const cards = memoryRound(path.slice(0, 3), 40, emptyProgress());
      cards.forEach((c, i) => {
        if (c.kind === 'choice') expect(cards.slice(i).some((x) => x.kind === 'gap' && x.id.replace(/key$/, 'verse') === c.id)).toBe(false);
      });
    });
  });

  it('suggest a rating from the key points made', () => {
    expect([0, 1, 2, 3].map((n) => suggestFromPoints(n, 3))).toEqual([undefined, 'shaky', 'shaky', 'solid']);
  });
});

describe('a round of everything', () => {
  const NOW = 100 * DAY;
  const idOf = (c: Card) => ('id' in c && c.id) || c.key;
  const kinds = (cards: Card[]) => cards.map((c) => (c.kind === 'objection' ? 'O' : 'x')).join('');
  const lessons = path.slice(0, 5);

  it('deals ten cards of every kind from the lessons begun, an objection first and the others spaced out', () => {
    const begun = new Set(lessons.map((t) => t.id));
    const judged = new Set<boolean>();
    times(40, () => {
      const cards = mixedRound(path, after(5), undefined, NOW);
      expect(kinds(cards)).toBe('OxxxOxxxOx');
      expect(new Set(cards.map(idOf)).size).toBe(10);
      expect(new Set(cards.map((c) => c.key)).size).toBe(10);
      for (const id of lessonsOf(cards)) expect(begun).toContain(id);
      expect(cards.every(asks)).toBe(true);
      judged.add(cards.filter((c) => c.kind === 'judge').length === 1);
    });
    expect([...judged]).toEqual([true]);
  });

  it('fills up from any lesson by itself, and from the first one for someone new, whichever path they are on', () => {
    for (const t of topics) {
      const cards = mixedRound([t], emptyProgress(), undefined, NOW);
      expect(cards, t.id).toHaveLength(10);
      expect(cards[0].kind, t.id).toBe('objection');
      expect(new Set(cards.map(idOf)).size, t.id).toBe(10);
    }
    for (const who of ['skeptic', 'muslim', 'doubts', 'all'] as const) expect([...lessonsOf(mixedRound(orderedTopics(who), emptyProgress()))], who).toEqual([orderedTopics(who)[0].id]);
  });

  it('opens with the objection the learner has just been shown, and asks it once', () => {
    for (const o of lessons.flatMap((t) => t.objections)) {
      const cards = mixedRound(path, after(5), o.id, NOW);
      expect(idOf(cards[0])).toBe(o.id);
      expect(kinds(cards)).toBe('OxxxOxxxOx');
      expect(cards.filter((c) => idOf(c) === o.id)).toHaveLength(1);
    }
    expect(kinds(mixedRound(path, after(5), 'gone', NOW))).toBe('OxxxOxxxOx');
  });

  it('asks what is due before anything new', () => {
    const past = { due: NOW - DAY, streak: 1 };
    const [a, b, c] = lessons;
    const drilled = [a.objections[0], b.objections[1], c.objections[0]].map((o) => o.id);
    const asked = [...a.quiz.slice(0, 2), ...c.quiz.slice(3, 5), recallItems(a)[0], recallItems(b)[0]].map((x) => x.id);
    const p: Progress = {
      ...after(5), drills: Object.fromEntries(drilled.map((id) => [id, 'got'])), review: Object.fromEntries(drilled.map((id) => [id, past])),
      quizLog: Object.fromEntries(asked.map((id) => [id, 1])), quizDue: Object.fromEntries(asked.map((id) => [id, past])),
    };
    times(20, () => expect(mixedRound(path, p, undefined, NOW).map(idOf)).toEqual(expect.arrayContaining([...drilled, ...asked])));
  });

  it('never has one card from memory give another away', () => {
    times(200, () => {
      const ids = mixedRound([path[1]], emptyProgress()).flatMap((c) => (c.kind === 'gap' || c.kind === 'verse' || (c.kind === 'choice' && /-(key|verse)$/.test(idOf(c))) ? [idOf(c).replace(/-?(key|verse)$/, '')] : []));
      expect(new Set(ids).size).toBe(ids.length);
    });
  });
});

describe('answers on the record', () => {
  beforeEach(() => progress.reset());

  it('schedule a card with an id, and leave the others to their game', () => {
    const [quiz] = quizRound(topics[0].quiz, 1, emptyProgress()) as CardOf<'choice'>[];
    record(quiz, quiz.answer);
    expect(currentProgress().quizLog).toEqual({ [quiz.id]: 1 });
    expect(currentProgress().xp).toBe(2);
    const [judge] = sortRound(path, emptyProgress()) as CardOf<'judge'>[];
    record(judge, 'none');
    expect(currentProgress().quizLog[judge.id]).toBe(0);
    const before = currentProgress();
    for (const c of [...volleyRound(topics[0]), ...mapRound(path, emptyProgress()), ...timelineRound(path, emptyProgress()), ...buildRound(path, emptyProgress())]) record(c, good(c));
    expect(currentProgress()).toBe(before);
  });

  it('count a solid reply to any comeback, however deep, toward holding your ground', () => {
    const topic = getTopic('existence-of-god')!;
    let cards: CardOf<'objection'>[] = [];
    while (cards.length < 4) cards = drillCards([{ objection: topic.objections.find((o) => o.followUps?.length)!, topic }], true) as CardOf<'objection'>[];
    for (const c of cards.slice(1, 4)) record(c, 'solid');
    expect(newAwards(currentProgress()).map((a) => a.id)).toContain('held-ground');
  });

  it('turn every exam question into a card that keeps its right answer', () => {
    for (const item of drawExam(examLessons(getTrack('foundations')!))) {
      if (item.kind === 'choice') continue;
      const c = recallCard(item);
      expect(wasRight(c, good(c)), item.id).toBe(true);
    }
  });
});
