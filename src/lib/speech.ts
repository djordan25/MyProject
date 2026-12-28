import { canPlayClips, getClip, playClip, readyPlayer, stopClip } from './clips';
import { bridge, isNative } from './native';

/**
 * Reads aloud: each segment from its recording in the chosen voice, or with the device's own voice where there is no
 * recording or it cannot be downloaded.
 */
export const canSpeak = isNative || canPlayClips || (typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);

export interface Segment {
  /** The words of one recording (see spoken.ts). */
  text: string;
  /** Silence after this segment, in milliseconds. */
  pauseAfter?: number;
  /** Lets the page show what is being read. */
  id?: string;
}

const ORDER = { 1: 'First', 2: 'Second', 3: 'Third' };
const BOOKS = 'Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy|Peter|John|Maccabees|Enoch|Clement|Esdras';

/** Reads naturally: drops citations in parentheses and says chapter, verse, and the number of a book as words. */
export function forSpeech(text: string): string {
  return text
    .replace(/\s*\((?:[^()]*\d+:\d+[^()]*|Sahih [^()]*\d+[^()]*)\)/g, '')
    .replace(/(\d+):(\d+)\s*[-–]\s*(\d+)/g, '$1, verses $2 to $3')
    .replace(/(\d+):(\d+)/g, '$1, verse $2')
    .replace(new RegExp(`\\b([123]) (?=(?:${BOOKS})\\b)`, 'g'), (_, n: '1' | '2' | '3') => `${ORDER[n]} `)
    .replace(/\bLORD\b(?! OF)/g, 'Lord')
    .replace(/\[([^\]]*)\]/g, '$1')
    .replace(/ ≠ /g, ' is not ')
    .replace(/([^\d\s]) = /g, '$1: ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Sentences, so long passages are not cut off by browsers that stop long utterances. */
const sentences = (text: string) => text.match(/[^.!?…]+[.!?…]+["”’)]*|[^.!?…]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];

let voice: SpeechSynthesisVoice | null | undefined;
function pickVoice(): SpeechSynthesisVoice | null {
  if (voice !== undefined && voice !== null) return voice;
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'));
  const score = (v: SpeechSynthesisVoice) =>
    (/natural|enhanced|premium|neural/i.test(v.name) ? 4 : 0) + (/en[-_]us/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
  voice = voices.sort((a, b) => score(b) - score(a))[0] ?? null;
  return voice;
}

/** Reads one sentence, then calls back. */
function utter(text: string, rate: number, done: () => void): void {
  if (isNative) {
    void bridge().then((b) => b.say(text, rate)).then(done, done);
    return;
  }
  if (!('speechSynthesis' in window)) return void setTimeout(done, 0);
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) u.voice = v;
  u.rate = rate;
  u.onend = done;
  u.onerror = done;
  window.speechSynthesis.speak(u);
}

const hush = () => {
  stopClip();
  if (isNative) void bridge().then((b) => b.hush());
  else window.speechSynthesis?.cancel();
};

let cut: (() => void) | undefined;
/** Stops whatever is being read. */
export const quiet = (): void => cut?.();

/**
 * Reads the segments in order, in place of anything being read already. Returns a function that stops reading.
 * onSegment fires as each segment starts; onEnd once all have been read; onCut if something else puts a stop to it.
 */
export function speak(segments: Segment[], handlers: { onSegment?: (i: number) => void; onEnd?: () => void; onCut?: () => void } = {}, rate = 1): () => void {
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const end = () => {
    stopped = true;
    cut = undefined;
  };
  const stop = () => {
    if (stopped) return;
    end();
    clearTimeout(timer);
    hush();
  };
  quiet();
  hush();
  readyPlayer();
  cut = () => {
    stop();
    handlers.onCut?.();
  };

  const play = (i: number) => {
    if (stopped) return;
    if (i >= segments.length) {
      end();
      stopClip();
      return handlers.onEnd?.();
    }
    handlers.onSegment?.(i);
    const words = forSpeech(segments[i].text);
    const next = () => {
      if (!stopped) timer = setTimeout(() => play(i + 1), segments[i].pauseAfter ?? 400);
    };
    const parts = sentences(words);
    const say = (j: number) => {
      if (stopped) return;
      if (j >= parts.length) next();
      else utter(parts[j], rate, () => say(j + 1));
    };
    if (!canPlayClips) return say(0);
    void getClip(words).then((clip) => {
      if (stopped) return;
      if (i + 1 < segments.length) void getClip(forSpeech(segments[i + 1].text)); // so that it is there in time
      if (!clip) return say(0);
      void playClip(clip, rate, quiet).then((heard) => (heard === 'blocked' ? cut?.() : heard ? next() : say(0)));
    });
  };

  play(0);
  return stop;
}
