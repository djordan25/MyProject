import { useLayoutEffect, useSyncExternalStore } from 'react';

let open = 0;
const listeners = new Set<() => void>();
const change = (by: number) => {
  open += by;
  listeners.forEach((l) => l());
};

/** Gives a round the whole screen for as long as it is mounted and `on`: the app's bars and footer make way for it. */
export function useWholeScreen(on = true): void {
  useLayoutEffect(() => {
    if (!on) return undefined;
    change(1);
    return () => change(-1);
  }, [on]);
}

/** Whether a round has the screen. */
export const usePlaying = (): boolean =>
  useSyncExternalStore((l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  }, () => open > 0);
