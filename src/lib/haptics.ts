import { bridge, isNative } from './native';
import { store } from './store';

/** A short vibration on phones that support it (the phone app, and Android browsers). */
const PATTERNS = { card: 8, tap: 10, success: [12, 60, 24], miss: [30, 40, 30] } as const;
export type Buzz = keyof typeof PATTERNS;

const KEY = 'apologetics-vibration';
/** On unless turned off in Settings. Someone who has asked their phone for less motion has it off until they turn it on. */
export function vibrates(): boolean {
  const chosen = store.get(KEY);
  return chosen === null ? !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches : chosen === 'on';
}
export const setVibrates = (on: boolean): void => store.set(KEY, on ? 'on' : 'off');

/** Cards passed on the way to a distant one are felt as one move, not as a rattle. */
const APART = 150;
let lastCard = -APART;

export function buzz(kind: Buzz = 'tap'): void {
  try {
    if (!vibrates()) return;
    if (kind === 'card') {
      const now = performance.now();
      const close = now - lastCard < APART;
      lastCard = now;
      if (close) return;
    }
    if (isNative) void bridge().then((b) => b.haptic(kind));
    else navigator.vibrate?.(PATTERNS[kind] as number | number[]);
  } catch {
    /* not supported */
  }
}
