import { useSyncExternalStore } from 'react';
import { store } from './store';

/** One of a few choices, kept on this device. Whatever shows it, on any page, changes with it. */
export function setting<T extends string>(key: string, options: readonly T[], first: T) {
  const saved = store.get(key) as T | null;
  let now = saved !== null && options.includes(saved) ? saved : first;
  const watchers = new Set<() => void>();
  const watch = (w: () => void) => {
    watchers.add(w);
    return () => void watchers.delete(w);
  };
  const get = () => now;
  return {
    get,
    set(next: T): void {
      now = next;
      store.set(key, next);
      watchers.forEach((w) => w());
    },
    use: (): T => useSyncExternalStore(watch, get),
  };
}
