import { bridge, isNative } from './native';

/** A short vibration on phones that support it (the phone app, and Android browsers). Skipped when the user asks for reduced motion. */
const PATTERNS = { tap: 10, success: [12, 60, 24], miss: [30, 40, 30] } as const;
export type Buzz = keyof typeof PATTERNS;

export function buzz(kind: Buzz = 'tap'): void {
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (isNative) void bridge().then((b) => b.haptic(kind));
    else navigator.vibrate?.(PATTERNS[kind] as number | number[]);
  } catch {
    /* not supported */
  }
}
