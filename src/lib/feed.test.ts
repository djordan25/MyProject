import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getTopic, topics } from '../content';
import passages from '../content/data/passages.json';
import { ARGUMENTS } from '../content/games';
import { VERSE_GAPS } from '../content/verseGaps';
import { AWARDS, nearestAward, newAwards } from './awards';
import { asks, isReturn, objectionCard, quizCard, record, type Answer, type Card, type CardOf } from './cards';
import { dueItems, dueTotal } from './due';
import { answered, ASKING, buildFeed, buildLesson, ENOUGH_ASKED, feedReviews, lessonShare, minutesFor, PARTS, planFor, readingCards, REVIEWS, ROUND, standsAlone, withReturn } from './feed';
import { ahead, answerCard, clearFeed, firstLeft, left, moveTo, newLesson, newRound, nextFrom, nextLeft, openRound, rightIn, savedRound, saveRound, settle, type Round } from './feedState';
import { nextUp } from './nextUp';
import { ideaKey, topicCleared } from './path';
import { orderedTracks, pathTracks } from './profile';
import { currentProgress, emptyProgress, progress, type Progress } from './progress';
import { introDue, introSeen } from './intro';

const DAY = 864e5;
const NOW = new Date(2026, 2, 2, 12).getTime();
const good = (c: Card): Answer => (c.kind === 'judge' ? c.verdict : c.kind === 'choice' || c.kind === 'verse' ? c.answer : 'solid');
const bad = (c: Card): Answer => (c.kind === 'judge' ? 'nothing' : c.kind === 'choice' || c.kind === 'verse' ? (c.answer + 1) % c.options.length : 'again');

/** Goes through a round from top to bottom, as a learner swiping would. */
function play(r: Round, answer = good): Round {
  let now = r;
  for (let i = 0; i < now.cards.length; i++) {
    now = moveTo(now, i);
    if (asks(now.cards[i])) now = answerCard(now, now.cards[i], answer(now.cards[i]));
  }
  return moveTo(now, now.cards.length);
}
/** A record in which everything in these lessons was practiced long ago. */
const allDue = (ts = topics): Progress => ({
  ...emptyProgress(),
  drills: Object.fromEntries(ts.flatMap((t) => t.objections.map((o) => [o.id, 'got' as const]))),
  quizLog: Object.fromEntries(ts.flatMap((t) => t.quiz.map((q) => [q.id, 1]))),
});

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
  const saved = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved.get(k) ?? null, setItem: (k: string, v: string) => saved.set(k, v), removeItem: (k: string) => saved.delete(k) });
  progress.reset();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('a round of the feed', () => {
  it('starts a new learner on the first lesson of their path, with nothing twice', () => {
    for (const [audience, first] of [['skeptic', orderedTracks('skeptic')[0].sections[0].topicIds[0]], ['muslim', 'islam-understanding'], ['doubts', 'problem-of-evil']] as const) {
      const cards = buildFeed(emptyProgress(), audience, NOW);
      expect(cards.length).toBeGreaterThanOrEqual(ROUND - 4);
      expect(cards.filter((c) => c.kind === 'idea')).toHaveLength(PARTS);
      expect(cards.length).toBeLessThanOrEqual(ROUND);
      expect(cards[0]).toMatchObject({ kind: 'objection', topicId: first });
      expect(new Set(cards.map((c) => c.key)).size).toBe(cards.length);
      expect(cards.every((c) => !('topicId' in c) || c.topicId === first)).toBe(true);
      expect(new Set(cards.map((c) => c.kind))).toEqual(new Set([...['objection', 'idea', 'read', 'choice', 'judge'], ...cards.map((c) => c.kind)]));
    }
  });

  it('keeps an objection with its comeback, and a part of a lesson whole and in order', () => {
    for (let n = 0; n < 40; n++) {
      const cards = buildFeed(emptyProgress(), 'skeptic', NOW);
      cards.forEach((c, i) => {
        if (c.kind === 'objection' && c.after) expect(cards[i - 1]).toMatchObject({ kind: 'objection', says: c.after });
        if (c.kind === 'read' || c.kind === 'scripture') expect(cards[i - 1]).toMatchObject(c.n === 1 ? { kind: 'idea', section: c.section } : { n: c.n - 1, section: c.section });
      });
    }
  });

  it('follows a part of a lesson only with a question its cards have answered', () => {
    let found = 0;
    for (const t of topics.slice(0, 12)) {
      const cards = buildFeed({ ...emptyProgress(), quizBest: Object.fromEntries(topics.filter((x) => x !== t).map((x) => [x.id, 1])), lessonsRead: Object.fromEntries(topics.filter((x) => x !== t).map((x) => [x.id, true])) }, 'skeptic', NOW);
      cards.forEach((c, i) => {
        const before = cards[i - 1];
        if (c.kind !== 'choice' || c.claim || (before?.kind !== 'read' && before?.kind !== 'scripture')) return;
        const topic = getTopic(c.topicId)!;
        found++;
        expect(answered(topic.quiz.find((q) => q.id === c.id)!, topic, before.section), c.id).toBe(true);
      });
    }
    expect(found).toBeGreaterThan(0);
  });

  it('weaves in what is due, more of it when more is waiting, and still makes room for the lesson', () => {
    const { quiz, objections } = topics.find((t) => t.objections.length > 2)!;
    const few: Progress = { ...emptyProgress(), drills: { [objections[0].id]: 'got', [objections[1].id]: 'got', [objections[2].id]: 'got' }, quizLog: Object.fromEntries(quiz.slice(0, 6).map((q) => [q.id, 1])) };
    for (const [p, reviews] of [[few, REVIEWS.few], [allDue(topics.slice(20, 24)), REVIEWS.most]] as const) {
      const due = feedReviews(p, 'skeptic', NOW);
      expect(due).toHaveLength(reviews);
      expect(due.filter((c) => c.kind === 'objection')).toHaveLength(Math.ceil(reviews / 2));
      const cards = buildFeed(p, 'skeptic', NOW);
      const keys = new Set(cards.map((c) => c.key));
      expect(due.every((c) => keys.has(c.key))).toBe(true);
      expect(cards.length).toBeLessThanOrEqual(ROUND);
      expect(cards.filter(asks).length).toBeLessThanOrEqual(ASKING);
      expect(cards.filter((c) => c.kind === 'idea').length).toBeGreaterThan(0);
    }
    expect(feedReviews(emptyProgress(), 'skeptic', NOW)).toEqual([]);
  });

  it('goes on with the lesson however much is waiting', () => {
    const first = nextUp(emptyProgress(), 'skeptic');
    const lesson = first?.kind === 'topic' ? first.topic : topics[0];
    progress.importJson(JSON.stringify(allDue(topics.filter((t) => t !== lesson))));
    let days = 0;
    while (!topicCleared(currentProgress(), lesson) && days < 20) {
      vi.setSystemTime(NOW + days++ * DAY);
      const p = currentProgress();
      const r = newRound('skeptic');
      const met = (c: Card) => ('id' in c && c.id ? p.quizLog[c.id] !== undefined || Boolean(p.drills[c.id]) : false);
      expect(r.cards.filter((c) => asks(c) && 'topicId' in c && c.topicId === lesson.id && !met(c)).length, `day ${days}`).toBeGreaterThan(0);
      play(r);
    }
    expect(days).toBeLessThan(16);
  });

  it('leaves room beside the most reviews for the longest part of any lesson', () => {
    for (const t of topics) t.lesson.forEach((_, i) => expect(readingCards(t, i).length + 2, `${t.id} ${i}`).toBeLessThanOrEqual(ROUND - REVIEWS.most));
  });

  it('does not let reviews pile up on someone who does the day’s cards and no more', () => {
    // Before the reviews grew with what was waiting, over a hundred were by now.
    for (let d = 0; d < 45; d++) {
      vi.setSystemTime(NOW + d * DAY);
      const n = nextUp(currentProgress(), 'skeptic');
      if (n?.kind === 'boss') progress.recordBoss(n.step.key, 1);
      let i = 0;
      play(newRound('skeptic'), (c) => (i++ % 8 === 7 ? bad(c) : good(c)));
    }
    vi.setSystemTime(NOW + 45 * DAY);
    expect(dueTotal(dueItems(topics, currentProgress()))).toBeLessThan(60);
    expect(topics.filter((t) => topicCleared(currentProgress(), t)).length).toBeGreaterThan(2);
  });

  it('never asks more than a dozen questions, even with nothing left to read', () => {
    const first = nextUp(emptyProgress(), 'skeptic');
    const id = first?.kind === 'topic' ? first.topic.id : '';
    const cards = buildFeed({ ...emptyProgress(), lessonsRead: { [id]: true } }, 'skeptic', NOW);
    expect(cards.some((c) => c.kind === 'idea')).toBe(false);
    expect(cards.filter(asks)).toHaveLength(ASKING);
  });

  it('still has cards for someone who has finished everything', () => {
    const p = { ...allDue(), lessonsRead: Object.fromEntries(topics.map((t) => [t.id, true])), quizBest: Object.fromEntries(topics.map((t) => [t.id, 1])) };
    p.bosses = Object.fromEntries(pathTracks('all').flatMap((t) => t.sections.map((_, i) => [`${t.id}:${i}`, 1])));
    p.exams = Object.fromEntries(pathTracks('all').map((t) => [t.id, 1]));
    expect(nextUp(p, 'all')).toBeNull();
    expect(buildFeed(p, 'all', NOW).length).toBeGreaterThan(6);
  });
});

describe('answering cards', () => {
  it('brings a missed card back once, a few places on, with its options in a new order', () => {
    const cards = buildFeed(emptyProgress(), 'skeptic', NOW);
    for (const c of cards.filter(asks)) {
      const next = withReturn(cards, c.key, bad(c));
      expect(next).toHaveLength(cards.length + 1);
      const back = next.findIndex(isReturn);
      expect(back).toBeGreaterThan(cards.indexOf(c));
      const after = next[back + 1];
      if (after?.kind === 'objection') expect(after.after).toBeUndefined();
      if (c.kind === 'choice' || c.kind === 'verse') {
        const b = next[back] as CardOf<'choice'>;
        expect(b.options[b.answer]).toBe(c.options[c.answer]);
        expect(b.options).not.toEqual(c.options);
      }
      expect(withReturn(next, next[back].key, bad(c))).toHaveLength(next.length);
      expect(withReturn(cards, c.key, good(c))).toBe(cards);
    }
  });

  it('records answers where lessons and quizzes do, and an answer cannot be changed', () => {
    const r = newRound('skeptic');
    const quiz = r.cards.find((c): c is CardOf<'choice'> => c.kind === 'choice')!;
    const missed = answerCard(r, quiz, bad(quiz));
    expect(currentProgress().quizLog[quiz.id]).toBe(0);
    expect(answerCard(missed, quiz, quiz.answer)).toBe(missed);
    const said = r.cards[0] as CardOf<'objection'>;
    answerCard(missed, said, 'solid');
    expect(currentProgress().confidence[said.id]).toBe('solid');
    expect(currentProgress().days).toHaveLength(1);
  });

  it('counts a part of a lesson as read only once its last card has been passed', () => {
    const r = newRound('skeptic');
    const at = r.cards.findIndex((c) => c.kind === 'idea');
    const idea = r.cards[at] as CardOf<'idea'>;
    const last = r.cards.findLastIndex((c) => (c.kind === 'read' || c.kind === 'scripture') && c.section === idea.section);
    const seen = () => currentProgress().ideas[ideaKey(idea.topicId, idea.section)];
    expect(last).toBeGreaterThan(at);
    moveTo(r, last);
    expect(seen()).toBeUndefined();
    moveTo(r, last + 1);
    expect(seen()).toBe(true);
  });

  it('clears a lesson after everything in it has been met and enough questions answered, then moves on', () => {
    const first = nextUp(currentProgress(), 'skeptic');
    const topic = first?.kind === 'topic' ? first.topic : undefined;
    let rounds = 0;
    while (!topicCleared(currentProgress(), topic!) && rounds < 6) {
      const r = play(newRound('skeptic'));
      expect(left(r)).toBe(0);
      rounds++;
      if (topicCleared(currentProgress(), topic!)) expect(r.cleared).toEqual([topic!.id]);
    }
    const p = currentProgress();
    expect(rounds).toBeGreaterThan(1);
    expect(rounds).toBeLessThanOrEqual(4);
    expect(topic!.quiz.filter((q) => p.quizLog[q.id] !== undefined).length).toBeGreaterThanOrEqual(ENOUGH_ASKED);
    expect(p.rounds).toBe(rounds);
    expect(nextUp(p, 'skeptic')).not.toMatchObject({ kind: 'topic', topic });
  });

  it('does not clear a lesson for someone who keeps getting its questions wrong', () => {
    for (let i = 0; i < 5; i++) play(newRound('skeptic'), bad);
    const first = getTopic(orderedTracks('skeptic')[0].sections[0].topicIds[0])!;
    expect(currentProgress().lessonsRead[first.id]).toBe(true);
    expect(topicCleared(currentProgress(), first)).toBe(false);
  });

  it('ends on the section challenge once it is open, and drops that round when it has been passed', () => {
    for (let i = 0; i < 40 && nextUp(currentProgress(), 'skeptic')?.kind === 'topic'; i++) play(newRound('skeptic'));
    const next = nextUp(currentProgress(), 'skeptic');
    expect(next?.kind).toBe('boss');
    const r = openRound('skeptic');
    expect(r.cards[r.cards.length - 1]).toMatchObject({ kind: 'step', to: expect.stringMatching(/^\/boss\//) });
    saveRound(r);
    if (next?.kind === 'boss') progress.recordBoss(next.step.key, 1);
    expect(openRound('skeptic').cards.some((c) => c.kind === 'step')).toBe(false);
  });

  it('keeps the day’s work when the challenge at its end is passed', () => {
    for (let i = 0; i < 40 && nextUp(currentProgress(), 'skeptic')?.kind === 'topic'; i++) play(newRound('skeptic'));
    const r = play(openRound('skeptic'));
    expect(r.cards.at(-1)).toMatchObject({ kind: 'step' });
    saveRound(moveTo(r, r.cards.length - 1));
    const next = nextUp(currentProgress(), 'skeptic');
    progress.recordBoss(next?.kind === 'boss' ? next.step.key : '', 1);
    const after = openRound('skeptic');
    expect(after.cards).toEqual(r.cards.slice(0, -1));
    expect([left(after), after.at]).toEqual([0, after.cards.length]);
  });

  it('clears a lesson whose last part was done in Practice or on its own page', () => {
    const topic = topics[0];
    for (const c of topic.quiz.slice(0, ENOUGH_ASKED).map((q) => quizCard(q))) record(c, good(c));
    for (const o of topic.objections) record(objectionCard(o, topic), 'solid');
    expect(settle(topic.id)).toBe(false);
    progress.markLessonRead(topic.id);
    expect(settle(topic.id)).toBe(true);
    expect(topicCleared(currentProgress(), topic)).toBe(true);
    expect(settle(topic.id)).toBe(false); // which has been said already
  });

  it('marks a lesson read once every part has been, even if its quiz cleared it first, so that it can earn its seal', () => {
    const topic = topics[0];
    progress.recordQuiz(topic.id, 1);
    expect(topicCleared(currentProgress(), topic)).toBe(true);
    let r = newLesson(topic);
    for (let i = 0; i < 6 && !currentProgress().lessonsRead[topic.id]; i++) r = play(newLesson(topic));
    expect(currentProgress().lessonsRead[topic.id]).toBe(true);
    expect(r.cleared).toEqual([]); // it was cleared before
  });

  it('counts only the day’s own cards as a full round', () => {
    play(newLesson(topics[0]));
    expect(currentProgress().rounds).toBe(0);
    play(newRound('skeptic'));
    expect(currentProgress().rounds).toBe(1);
  });
});

describe('the saved round', () => {
  it('is picked up again the same day, and replaced on another day, for another focus or after a reset', () => {
    const r = moveTo(newRound('skeptic'), 2);
    saveRound(r);
    expect(openRound('skeptic')).toEqual(r);
    expect(openRound('muslim').cards[0]).toMatchObject({ topicId: 'islam-understanding' });
    expect(openRound('skeptic', NOW + DAY)).toMatchObject({ at: 0, answers: {} });
    clearFeed();
    expect(openRound('skeptic').at).toBe(0);
    localStorage.setItem('apologetics-feed', '{"cards":');
    expect(openRound('skeptic').cards.length).toBeGreaterThan(5);
  });

  it('is left alone when it is damaged', () => {
    const r = newRound('skeptic');
    for (const broken of ['{', 'null', '{}', '[]', { ...r, cards: [null] }, { ...r, cards: [{ key: 'x' }] }, { ...r, at: 'two' }, { ...r, cleared: null }, { ...r, answers: null }]) {
      localStorage.setItem('apologetics-feed', typeof broken === 'string' ? broken : JSON.stringify(broken));
      expect(savedRound('skeptic'), JSON.stringify(broken).slice(0, 60)).toBeNull();
      expect(openRound('skeptic').cards.length).toBeGreaterThan(5);
    }
    saveRound(r);
    expect(savedRound('skeptic')).toEqual(r);
  });

  it('counts what is left and what was right, a returned card once', () => {
    let r = newRound('skeptic');
    const quiz = r.cards.find((c) => c.kind === 'choice')!;
    const total = left(r);
    r = answerCard(r, quiz, bad(quiz));
    expect(left(r)).toBe(total);
    expect(rightIn(r)).toBe(0);
    const back = r.cards.find(isReturn)!;
    r = answerCard(r, back, good(back));
    expect(rightIn(r)).toBe(1);
    expect(firstLeft(r)).toBe(0);
  });
});

describe('a lesson’s own cards', () => {
  it('are of that lesson alone, whole and none twice, and lead through all of it to clearing it', () => {
    for (const topic of topics) {
      let rounds = 0;
      let share = 0;
      progress.reset();
      while (!topicCleared(currentProgress(), topic)) {
        const r = newLesson(topic);
        expect(r.cards.length).toBeGreaterThan(0);
        expect(r.cards.length).toBeLessThanOrEqual(ROUND);
        expect(new Set(r.cards.map((c) => c.key)).size).toBe(r.cards.length);
        expect(r.cards.every((c) => 'topicId' in c && c.topicId === topic.id)).toBe(true);
        play(r);
        const now = lessonShare(currentProgress(), topic);
        expect(now).toBeGreaterThan(share);
        share = now;
        expect(++rounds).toBeLessThan(10);
      }
      expect(share).toBe(1);
    }
  });

  it('are the next ones, so that a second round goes on from the first', () => {
    const topic = getTopic('truth-and-relativism')!;
    const first = newLesson(topic);
    play(first);
    const met = new Set(first.cards.filter((c) => c.kind !== 'choice').map((c) => c.key));
    expect(buildLesson(currentProgress(), topic, NOW).filter((c) => met.has(c.key))).toEqual([]);
  });

  it('need not be met again in the day’s round, which is shorter by what was done', () => {
    let day = newRound('skeptic');
    saveRound(day);
    const topic = getTopic((day.cards[0] as CardOf<'objection'>).topicId)!;
    // The first two cards today, then a round of the lesson on the path.
    for (const i of [0, 1]) day = answerCard(moveTo(day, i), day.cards[i], good(day.cards[i]));
    saveRound(day);
    expect(openRound('skeptic')).toEqual(day);
    play(newLesson(topic));
    const now = openRound('skeptic');
    expect(now.cards.slice(0, 2)).toEqual(day.cards.slice(0, 2));
    expect(now.cards.length).toBeLessThan(day.cards.length);
    const p = currentProgress();
    for (const c of now.cards.slice(2)) {
      if (c.kind === 'objection') expect(p.drills[c.id]).toBeUndefined();
      if ('section' in c) expect(p.ideas[ideaKey(c.topicId, c.section)]).toBeUndefined();
      if (c.kind === 'choice') expect(p.quizLog[c.id]).toBeUndefined();
    }
  });

  it('keep the cards of the day’s round that the learner has only gone back past', () => {
    let day = newRound('skeptic');
    for (let i = 0; i < day.cards.length; i++) day = moveTo(day, i);
    day = moveTo(day, 1);
    saveRound(day);
    expect(openRound('skeptic').cards).toEqual(day.cards);
  });
});

describe('finding the way', () => {
  it('leads back over the cards already done to the ones swiped past', () => {
    let r = newRound('skeptic');
    const asking = r.cards.flatMap((c, i) => (asks(c) ? [i] : []));
    const [first, second] = [asking[1], asking[4]];
    for (let i = 0; i < r.cards.length; i++) {
      r = moveTo(r, i);
      if (asks(r.cards[i]) && i !== first && i !== second) r = answerCard(r, r.cards[i], good(r.cards[i]));
    }
    r = moveTo(r, r.cards.length);
    expect(firstLeft(r)).toBe(first);
    r = answerCard(moveTo(r, first), r.cards[first], good(r.cards[first]));
    expect(nextFrom(r, first)).toBe(second);
    r = answerCard(moveTo(r, second), r.cards[second], good(r.cards[second]));
    // A challenge that has opened is still ahead; otherwise there is only the end.
    expect(nextFrom(r, second)).toBe(r.cards.at(-1)!.kind === 'step' ? r.cards.length - 1 : r.cards.length);
    // From a card only looked back at, one step at a time.
    expect(nextFrom(r, first)).toBe(first + 1);
  });

  it('skips to the next card when nothing has been answered yet', () => {
    const r = newRound('skeptic');
    r.cards.forEach((_, i) => expect(nextLeft(r, i)).toBe(i + 1));
  });
});

describe('the material', () => {
  it('has enough questions that stand alone to clear any lesson', () => {
    for (const t of topics) expect(t.quiz.filter(standsAlone).length, t.id).toBeGreaterThanOrEqual(ENOUGH_ASKED);
  });

  it('has a key line for every part of every lesson, since that is the idea card', () => {
    for (const t of topics) for (const s of t.lesson) expect(s.keyLine, `${t.id}: ${s.heading}`).toBeTruthy();
  });

  it('gives arguments ids of their own, because answers to them share the quiz record', () => {
    const ids = [...ARGUMENTS.map((a) => a.id), ...topics.flatMap((t) => t.quiz.map((q) => q.id))];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('quotes each verse exactly as the bundled Berean text has it, with four different words to choose from', () => {
    const all = passages as unknown as Record<string, { v?: [string, string][] }>;
    for (const g of VERSE_GAPS) {
      const text = all[g.ref]?.v?.map(([, t]) => t).join(' ') ?? '';
      expect(text, g.ref).toContain(g.text.replace(/[{}]/g, ''));
      const words = [...g.text.matchAll(/\{(.+?)\}/g)].map((m) => m[1]);
      expect(new Set(words).size, g.ref).toBe(1);
      expect(new Set([words[0], ...g.wrong].map((w) => w.toLowerCase())).size, g.ref).toBe(4);
    }
    expect(new Set(VERSE_GAPS.map((g) => g.ref)).size).toBe(VERSE_GAPS.length);
  });
});

describe('awards', () => {
  it('are none for a new learner, and each can be reached only once', () => {
    expect(newAwards(emptyProgress())).toEqual([]);
    expect(new Set(AWARDS.map((a) => a.id)).size).toBe(AWARDS.length);
    progress.rateDrill(topics[0].objections[0].id, 'shaky');
    expect(newAwards(currentProgress()).map((a) => a.id)).toEqual(['first-answer']);
    progress.giveAwards(['first-answer']);
    expect(newAwards(currentProgress())).toEqual([]);
    expect(currentProgress().awards).toEqual({ 'first-answer': '2026-03-02' });
  });

  it('notice something missed and then answered right', () => {
    const q = topics[0].quiz[0].id;
    progress.recordAnswer(q, true);
    expect(currentProgress().recovered).toBe(0);
    progress.recordAnswer(q, false);
    progress.recordAnswer(q, true);
    expect(currentProgress().recovered).toBe(1);
    progress.rateDrill('x', 'again');
    progress.rateDrill('x', 'solid');
    expect(currentProgress().recovered).toBe(2);
  });

  it('show the one that is nearest to being earned', () => {
    const p = emptyProgress();
    expect(nearestAward(p).id).toBe('first-answer');
    const solid = topics.flatMap((t) => t.objections).slice(0, 4).map((o) => o.id);
    const four: Progress = { ...p, awards: { 'first-answer': '2026-03-02' }, drills: Object.fromEntries(solid.map((id) => [id, 'got'])), confidence: Object.fromEntries(solid.map((id) => [id, 'solid'])) };
    expect(nearestAward(four).id).toBe('five-solid');
    expect(nearestAward({ ...four, awards: { 'first-answer': '2026-03-02', 'five-solid': '2026-03-02' } }).id).toBe('twenty-five-solid');
    expect(nearestAward({ ...four, awards: Object.fromEntries(AWARDS.map((a) => [a.id, '2026-03-02'])) })).toBe(AWARDS[AWARDS.length - 1]);
  });

  it('count solid replies to comebacks', () => {
    for (const o of topics[0].objections.slice(0, 3)) progress.rateDrill(`${o.id}.0`, 'solid');
    expect(newAwards(currentProgress()).map((a) => a.id)).toEqual(['held-ground']);
  });
});

describe('a day’s practice', () => {
  beforeEach(() => { progress.reset(); clearFeed(); });

  it('says how long is left, down to nothing at its end', () => {
    const r = newRound('skeptic');
    expect(ahead(r)).toHaveLength(r.cards.length);
    const whole = minutesFor(ahead(r));
    expect(whole).toBeGreaterThanOrEqual(3);
    expect(whole).toBeLessThanOrEqual(10);
    expect(ahead(play(r))).toEqual([]);
  });

  it('still counts what was swiped past', () => {
    const r = newRound('skeptic');
    expect(ahead(moveTo(r, r.cards.length))).toHaveLength(r.cards.filter(asks).length);
  });

  it('is planned for a day to come from what will be due by then', () => {
    expect(planFor(emptyProgress(), 'skeptic', NOW)).toMatchObject({ reviews: 0, fresh: true });
    expect(planFor(allDue(topics.slice(0, 3)), 'skeptic', NOW)!.reviews).toBeGreaterThan(0);
  });

  it('is explained once, before any practice', () => {
    expect(introDue()).toBe(true);
    introSeen();
    expect(introDue()).toBe(false);
  });
});
