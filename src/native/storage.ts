/**
 * A second copy of the learner's saved progress, kept where the phone will not clear it. This file must not import
 * anything that reads the store as it loads (progress, profile), or that would run before the copy is brought back.
 */
import { Preferences } from '@capacitor/preferences';
import { PREFIX, store, watchStore } from '../lib/store';

const quiet = () => undefined;
const pending = new Map<string, string>();
let saveTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Counts the writes, and is kept beside each copy. The copy with the higher count is the later one: a phone with no room
 * left may refuse the web view's, or close it before it has written.
 */
const COUNT = 'saves';
let saves = 0;
/** Whether the web view's copy has missed a write. Its count then stays where it was. */
let behind = false;

function countHere(): void {
  try {
    if (!behind) localStorage.setItem(COUNT, String(saves));
  } catch {
    behind = true;
  }
}

/** Writes out anything still waiting. */
export function flush(): Promise<unknown> {
  clearTimeout(saveTimer);
  const writes = [...pending].map(([key, value]) => Preferences.set({ key, value }));
  const count = String(saves);
  pending.clear();
  // The count goes last, so that it never speaks for something that was not written.
  return Promise.all(writes).then(() => Preferences.set({ key: COUNT, value: count })).catch(quiet);
}

/** Copies everything now, then keeps the copy up to date. Notes save on every keystroke, so writes are gathered for a moment. */
export function mirrorStore(): void {
  for (const key of store.keys()) pending.set(key, store.get(key) ?? '');
  saves += 1;
  countHere();
  void flush();
  watchStore((key, value, saved) => {
    saves += 1;
    if (!saved) behind = true;
    countHere();
    if (value === null) {
      pending.delete(key);
      void Preferences.remove({ key }).catch(quiet);
      return;
    }
    pending.set(key, value);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => void flush(), 500);
  });
}

/**
 * Brings back anything the web view has lost, and everything if its copy is the older one. Runs before the app loads,
 * because the app reads its progress once, at the start.
 */
export async function restoreStore(): Promise<void> {
  const here = Number(localStorage.getItem(COUNT) ?? 0);
  const there = Number((await Preferences.get({ key: COUNT })).value ?? 0);
  saves = Math.max(here, there);
  const { keys } = await Preferences.keys();
  for (const key of keys.filter((k) => k.startsWith(PREFIX))) {
    if (localStorage.getItem(key) !== null && there <= here) continue;
    const { value } = await Preferences.get({ key });
    if (value !== null) localStorage.setItem(key, value);
  }
}
