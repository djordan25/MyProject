import { useLayoutEffect, useSyncExternalStore } from 'react';

let open = 0;
const listeners = new Set<() => void>();
const change = (by: number) => {
  open += by;
  listeners.forEach((l) => l());
};

/**
 * Gives a round the whole screen for as long as it is mounted and `on`: the app's bars and footer make way for it. They
 * do so at once, and not only when the app is drawn again: a card that found itself in another place then would glide there.
 */
export function useWholeScreen(on = true): void {
  useLayoutEffect(() => {
    if (!on) return undefined;
    const app = document.querySelector('.app');
    app?.classList.add('feeding', 'playing');
    change(1);
    return () => {
      change(-1);
      if (!open) app?.classList.remove('playing');
    };
  }, [on]);
}

/** Whether a round has the screen. */
export const usePlaying = (): boolean =>
  useSyncExternalStore((l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  }, () => open > 0);
