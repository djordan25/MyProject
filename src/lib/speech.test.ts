import { beforeEach, describe, expect, it, vi } from 'vitest';
import { objectionSegments } from '../components/ListenButton';
import { topics } from '../content';
import passages from '../content/data/passages.json';
import { OTHER_WAYS } from '../content/ways';
import { openingSpeech, say, type Speech } from './cardSpeech';
import type { Card } from './cards';
import { CARDS_RECORDED, clipName, getReader } from './clips';
import { readingCards } from './feed';
import { exchangesOf } from './games';
import type { Passage } from './passages';
import { forSpeech, quiet, speak } from './speech';
import { recordings, spoken } from './spoken';

/** A stand-in for the browser's voice: a second to a sentence, one after another, and a word to each one cut off. */
interface Utterance { text: string; onend?: () => void; onerror?: () => void }
let said: string[];
let queue: Utterance[];
const next = () => {
  const u = queue[0];
  if (!u) return;
  said.push(u.text);
  setTimeout(() => {
    if (queue[0] !== u) return;
    queue.shift();
    next();
    u.onend?.();
  }, 1000);
};

beforeEach(() => {
  vi.useFakeTimers();
  said = [];
  queue = [];
  vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(public text: string) {} });
  vi.stubGlobal('window', {
    speechSynthesis: {
      getVoices: () => [],
      speak: (u: Utterance) => { if (queue.push(u) === 1) next(); },
      cancel: () => queue.splice(0).forEach((u) => setTimeout(() => u.onerror?.(), 0)),
    },
  });
  return () => vi.useRealTimers();
});

describe('reading aloud', () => {
  it('reads one sentence after another, then says it is done', () => {
    const onEnd = vi.fn();
    speak([{ text: 'One. Two (John 3:16).' }, { text: 'John 1:1-3 too.' }], { onEnd });
    vi.runAllTimers();
    expect(said).toEqual(['One.', 'Two.', 'John 1, verses 1 to 3 too.']);
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it('does not stop inside a number or after an initial', () => {
    speak([{ text: 'More than 20.6 million came. N. V. Tilak wrote “Come!” in A.D. 1914.' }]);
    vi.runAllTimers();
    expect(said).toEqual(['More than 20.6 million came.', 'N. V. Tilak wrote “Come!” in A.D. 1914.']);
  });

  it('gives way to whatever is read next, and does not carry on after it', () => {
    const first = { onEnd: vi.fn(), onCut: vi.fn() };
    const second = { onEnd: vi.fn(), onCut: vi.fn() };
    speak([{ text: 'One. Two. Three.' }], first);
    vi.advanceTimersByTime(500);
    speak([{ text: 'Four. Five.' }], second);
    vi.runAllTimers();
    expect(said).toEqual(['One.', 'Four.', 'Five.']);
    expect([first.onCut, first.onEnd, second.onEnd, second.onCut].map((f) => f.mock.calls.length)).toEqual([1, 0, 1, 0]);
    quiet();
    expect(second.onCut).not.toHaveBeenCalled();
  });

  it('stops without a word when it is told to', () => {
    const heard = { onEnd: vi.fn(), onCut: vi.fn() };
    const stop = speak([{ text: 'One. Two.' }], heard);
    vi.advanceTimersByTime(500);
    stop();
    vi.runAllTimers();
    expect(said).toEqual(['One.']);
    expect(heard.onEnd.mock.calls.length + heard.onCut.mock.calls.length).toBe(0);
  });
});

describe('recordings', () => {
  const lists = recordings(topics, passages as unknown as Record<string, Passage>);
  const every = Object.values(lists).flat();

  it('have a name each', () => {
    expect(new Set(every.map(clipName)).size).toBe(new Set(every).size);
  });

  it('are named as the app will ask for them', () => {
    const names = new Set(every.map(clipName));
    const o = topics[0].objections[0];
    for (const { text } of objectionSegments(o, true)) expect(names.has(clipName(forSpeech(text)))).toBe(true);
    for (const ref of ['John 3:16', 'Quran 4:157', 'Sahih al-Bukhari 4987']) {
      expect(names.has(clipName(forSpeech(spoken.passage(ref, (passages as unknown as Record<string, Passage>)[ref]))))).toBe(true);
    }
  });

  it('cover whatever a card on Today can read, and the other ways of answering', () => {
    const names = new Set(every.map(clipName));
    const recorded = (speech: Speech | undefined) => (speech?.segments ?? []).every(({ text }) => names.has(clipName(forSpeech(text))));
    const cards = topics.flatMap((topic): Card[] => [
      ...topic.lesson.flatMap((s, section): Card[] => [{ key: '', kind: 'idea', topicId: topic.id, section, title: s.heading, line: s.keyLine! }, ...readingCards(topic, section)]),
      ...exchangesOf(topic).map((e): Card => ({ key: '', kind: 'objection', topicId: topic.id, id: e.id, says: e.prompt, answer: e.answer, points: [], ...(e.depth ? { after: e.root } : {}) })),
    ]);
    expect(cards.filter((c) => !recorded(openingSpeech(c, true)))).toEqual([]);
    expect(cards.filter((c) => c.kind === 'idea' || c.kind === 'read').every((c) => openingSpeech(c, true))).toBe(true);
    // Until those are recorded, only the objections themselves can be heard as a card opens.
    if (!CARDS_RECORDED) expect(cards.filter((c) => openingSpeech(c)).length).toBe(topics.flatMap((t) => t.objections).length);
    for (const { short, ask } of Object.values(OTHER_WAYS)) expect(recorded(say(short)) && recorded(say(ask))).toBe(true);
  });

  it('say numbers, names and signs as a person would', () => {
    expect(forSpeech('1 Peter 3:15. Success ≠ truth. Variants = evidence. 1 + 1 = 2. The LORD said')).toBe('First Peter 3, verse 15. Success is not truth. Variants: evidence. 1 + 1 = 2. The Lord said');
    expect(every.filter((t) => /[≠→<>[\]{}|*_#]/.test(t))).toEqual([]);
    expect(forSpeech('Try 2 Nephi 2 and 3 Nephi 11:1. In 1 Peter 2:3 Peter agrees.')).toBe('Try Second Nephi 2 and Third Nephi 11, verse 1. In First Peter 2, verse 3 Peter agrees.');
    expect(forSpeech('“Grieve not” (18.66). It says so (Rig Veda 1.164.46). See Bhagavad Gita 4.7 and Chandogya Upanishad 5.10.7.')).toBe('“Grieve not”. It says so. See Bhagavad Gita 4, verse 7 and Chandogya Upanishad 5, 10, 7.');
    expect(forSpeech('West Virginia v. Barnette')).toBe('West Virginia versus Barnette');
    expect(every.filter((t) => /\d\.\d+\.\d|\([^)]*\d\.\d+(?:-\d+)?\)|[1-4] Nephi|verse (?:First|Second|Third) /.test(t) && !/Antiquities|Annals|Celsus|War |Letters |Church History/.test(t))).toEqual([]);
  });

  it('are Philippa’s unless the learner chooses otherwise', () => {
    expect(getReader()).toBe('philippa');
  });
});
