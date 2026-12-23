/**
 * A second copy of the learner's saved progress, kept where the phone will not clear it. This file must not import
 * anything that reads the store as it loads (progress, profile), or that would run before the copy is brought back.
 */
import { Preferences } from '@capacitor/preferences';
import { PREFIX, store, watchStore } from '../lib/store';

const quiet = () => undefined;
const pending = new Map<string, string>();
let saveTimer: ReturnType<typeof setTimeout> | undefined;

/** Writes out anything still waiting. */
export function flush(): Promise<unknown> {
  clearTimeout(saveTimer);
  const writes = [...pending].map(([key, value]) => Preferences.set({ key, value }));
  pending.clear();
  return Promise.all(writes).catch(quiet);
}

/** Copies everything now, then keeps the copy up to date. Notes save on every keystroke, so writes are gathered for a moment. */
export function mirrorStore(): void {
  for (const key of store.keys()) pending.set(key, store.get(key) ?? '');
  void flush();
  watchStore((key, value) => {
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

/** Brings back anything the web view has lost. Runs before the app loads, because the app reads its progress once, at the start. */
export async function restoreStore(): Promise<void> {
  const { keys } = await Preferences.keys();
  for (const key of keys.filter((k) => k.startsWith(PREFIX))) {
    if (localStorage.getItem(key) !== null) continue;
    const { value } = await Preferences.get({ key });
    if (value !== null) localStorage.setItem(key, value);
  }
}
