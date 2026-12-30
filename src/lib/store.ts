/**
 * The app's small on-device store. It is localStorage, plus a hook that lets the phone app keep a second copy:
 * iPhones may clear a web view's localStorage when space runs low, and a learner's progress must survive that.
 */
export const PREFIX = 'apologetics-';

type Watcher = (key: string, value: string | null, saved: boolean) => void;
let watcher: Watcher | null = null;

/** Called with every later write, and whether it was saved here; null means the key was removed. */
export const watchStore = (w: Watcher | null): void => {
  watcher = w;
};

/** What could not be saved, because storage is full or unavailable. */
const unsaved = new Set<string>();
export const isSaving = (): boolean => !unsaved.size;

export const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null; // storage unavailable (private mode)
    }
  },
  /** Saves the value, or removes the key when given null. If storage is unavailable the choice lasts for this visit only. */
  set(key: string, value: string | null): void {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      unsaved.delete(key);
    } catch {
      unsaved.add(key);
    }
    watcher?.(key, value, !unsaved.has(key));
  },
  /** Every key this app has saved. */
  keys(): string[] {
    try {
      return Object.keys(localStorage).filter((k) => k.startsWith(PREFIX));
    } catch {
      return [];
    }
  },
};
