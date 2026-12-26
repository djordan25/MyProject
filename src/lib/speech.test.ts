import { beforeEach, describe, expect, it, vi } from 'vitest';
import { quiet, speak } from './speech';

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
