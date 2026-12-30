import { isNative } from './native';
import { store } from './store';

/**
 * Recordings of what the app reads aloud, made with ElevenLabs by scripts/record-voice.mjs. They are on the website and
 * not in the phone app, which they would make hundreds of megabytes larger: each is downloaded the first time it is
 * played, and kept. Each is named after its words, so a text that is edited has none until it is recorded again.
 */
const PLACE = isNative ? 'https://djordan25.github.io/MyProject/voice' : 'voice';

export type Reader = 'philippa' | 'james';
/** Those whose recordings are made. Add 'james' once his are: until then, choosing him would give the device's own voice. */
const RECORDED: Reader[] = ['philippa'];
/** Whether the `cards` list in spoken.ts is recorded. Until it is, those words have no Listen button and Auto-play passes over them. */
export const CARDS_RECORDED = false;
export const READERS = ([{ id: 'philippa', label: 'Female' }, { id: 'james', label: 'Male' }] as const).filter((r) => RECORDED.includes(r.id));

const KEY = 'apologetics-voice';
export const getReader = (): Reader => READERS.find((r) => r.id === store.get(KEY))?.id ?? 'philippa';
export const setReader = (r: Reader): void => store.set(KEY, r);

/** The name of the recording of these words (cyrb53: short, and the same everywhere; a test makes sure no two are alike). */
export function clipName(words: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < words.length; i++) {
    const c = words.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, '0');
}

/* ---------- Kept recordings ---------- */

const KEPT = 'clips';
let shelf: Promise<IDBDatabase> | undefined;
const openShelf = () =>
  (shelf ??= new Promise((resolve, reject) => {
    const r = indexedDB.open('apologetics-voice', 1);
    r.onupgradeneeded = () => r.result.createObjectStore(KEPT);
    r.onsuccess = () => {
      r.result.onclose = letGo; // phones close it on an app left in the background
      resolve(r.result);
    };
    r.onerror = () => reject(r.error);
  }));
/** So that the next one to ask opens it again. */
const letGo = () => {
  shelf = undefined;
};
const inside = async (mode: IDBTransactionMode) => {
  try {
    return (await openShelf()).transaction(KEPT, mode).objectStore(KEPT);
  } catch (e) {
    letGo();
    throw e;
  }
};

/** Kept as bytes, because some phones lose track of the files behind a saved blob. */
async function kept(path: string): Promise<ArrayBuffer | undefined> {
  const clips = await inside('readonly');
  return new Promise((resolve, reject) => {
    const r = clips.get(path);
    r.onsuccess = () => resolve(r.result as ArrayBuffer | undefined);
    r.onerror = () => reject(r.error);
  });
}
const keep = async (path: string, bytes: ArrayBuffer) => void (await inside('readwrite')).put(bytes, path);

/* ---------- Getting one ---------- */

const asked = new Map<string, Promise<Blob | null>>();
const WAIT = 6000;
/** After a failed download the next minute goes without, so that a reading is not held up again at every line. */
const REST = 60_000;
let lost = -REST;

async function find(path: string): Promise<Blob | null> {
  const old = await kept(path).catch(() => undefined);
  if (old) return new Blob([old], { type: 'audio/mpeg' });
  if (performance.now() - lost < REST) throw new Error('Out of reach');
  const gone = (e: Error): never => {
    lost = performance.now();
    throw e;
  };
  const r = await fetch(`${PLACE}/${path}.mp3`, { signal: AbortSignal.timeout(WAIT) }).catch(gone);
  // Too busy just now, which says nothing about whether there is one.
  if (r.status >= 500 || r.status === 429) throw new Error(`Answered ${r.status}`);
  // A server that has no such file may answer with a page.
  if (!r.ok || /text\/html/.test(r.headers.get('content-type') ?? '')) return null;
  const bytes = await r.arrayBuffer().catch(gone); // it may also stop halfway
  void keep(path, bytes).catch(() => undefined); // it plays all the same if there is no room to keep it
  return new Blob([bytes], { type: 'audio/mpeg' });
}

/** The recording of these words in the chosen voice, or null when there is none or it cannot be reached. */
export function getClip(words: string): Promise<Blob | null> {
  const path = `${getReader()}/${clipName(words)}`;
  const before = asked.get(path);
  if (before) return before;
  const now = find(path).catch(() => {
    asked.delete(path); // out of reach for now, so the next one to ask tries again
    return null;
  });
  if (asked.size > 40) asked.clear(); // those played long ago are kept on the device, and need no memory
  asked.set(path, now);
  return now;
}

/* ---------- Playing one ---------- */

export const canPlayClips = typeof Audio !== 'undefined' && typeof indexedDB !== 'undefined';
let player: HTMLAudioElement | undefined;
let source = '';
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/** Browsers let a page make a sound only as something is pressed. This is called then, so that a recording may start a moment later. */
export function readyPlayer(): void {
  if (!canPlayClips || player) return;
  player = new Audio(SILENCE);
  void player.play().catch(() => undefined);
}

/** What the lock screen, a headset or a car can do while something is read: stop it. */
function onLockScreen(stop: (() => void) | null): void {
  if (!('mediaSession' in navigator)) return;
  for (const action of ['pause', 'stop'] as const) {
    try {
      navigator.mediaSession.setActionHandler(action, stop);
    } catch {
      /* this one is not offered here */
    }
  }
}

/**
 * Stops, and lets go of what was playing. A recording left in the player stays on the phone's lock screen, where it can
 * be started again with nothing in the app to stop it.
 */
export function stopClip(): void {
  if (!player) return;
  player.onended = player.onerror = player.onpause = null;
  player.pause();
  onLockScreen(null);
  if (!source) return;
  player.removeAttribute('src');
  player.load();
  URL.revokeObjectURL(source);
  source = '';
}

/** Plays a recording. True once it has been heard to its end, false if it would not play, and 'blocked' where the browser wants a tap first. `stop` is called when it is stopped from outside the app, as from the lock screen. */
export function playClip(clip: Blob, rate: number, stop: () => void): Promise<boolean | 'blocked'> {
  return new Promise((resolve) => {
    player ??= new Audio();
    const last = source;
    source = URL.createObjectURL(clip);
    const mine = source;
    let over = false;
    player.onended = () => {
      over = true;
      resolve(true);
    };
    player.onerror = () => resolve(false);
    // A phone call, or headphones pulled out. It also pauses at its end, which is said a moment later.
    player.onpause = () => void setTimeout(() => !over && source === mine && player!.paused && stop(), 300);
    player.src = source;
    if (last) URL.revokeObjectURL(last);
    onLockScreen(stop);
    player.defaultPlaybackRate = player.playbackRate = rate;
    player.play().catch((e: Error) => e.name !== 'AbortError' && resolve(e.name === 'NotAllowedError' && 'blocked'));
  });
}
