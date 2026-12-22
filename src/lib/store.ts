/**
 * The app's small on-device store. It is localStorage, plus a hook that lets the phone app keep a second copy:
 * iPhones may clear a web view's localStorage when space runs low, and a learner's progress must survive that.
 */
export const PREFIX = 'apologetics-';

type Watcher = (key: string, value: string | null) => void;
let watcher: Watcher | null = null;

/** Called with every later write; null means the key was removed. */
export const watchStore = (w: Watcher | null): void => {
  watcher = w;
};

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
    } catch {
      /* storage unavailable or full */
    }
    watcher?.(key, value);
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
