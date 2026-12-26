import { setBars } from './native';
import { store } from './store';

export type Theme = 'auto' | 'light' | 'dark';

const KEY = 'apologetics-theme';
const dark = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

export function loadTheme(): Theme {
  const t = store.get(KEY);
  return t === 'light' || t === 'dark' ? t : 'auto';
}

let current: Theme = 'auto';

/** A page that runs its own color up behind the status bar: the color, and whether light text is needed on it. */
export type Tone = { color: string; dark: boolean };
let tone: (() => Tone | null) | null = null;

/** Lets a page color the top of the screen while it is open. It is asked again whenever the theme changes. */
export function setTone(ask: (() => Tone | null) | null): void {
  tone = ask;
  paint();
}

/** EditorialUI switches on data-theme, so 'auto' resolves the device setting to light or dark and follows changes. */
function paint() {
  const resolved = current === 'auto' ? (dark() ? 'dark' : 'light') : current;
  document.documentElement.dataset.theme = resolved;
  const own = tone?.();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', own?.color ?? (resolved === 'dark' ? '#0e1216' : '#f8fafd'));
  setBars(resolved, own?.dark ?? resolved === 'dark');
}

if (typeof window !== 'undefined' && window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  // Repainted even when the theme is fixed, because the phone resets its own bars when its setting changes.
  const onChange = () => paint();
  // Safari before 14 only has the deprecated addListener.
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else mq.addListener?.(onChange);
}

/** Applies the theme to the page and remembers it. 'auto' follows the device setting. */
export function applyTheme(theme: Theme): void {
  current = theme;
  paint();
  store.set(KEY, theme === 'auto' ? null : theme);
}

export const nextTheme = (t: Theme): Theme => (t === 'auto' ? 'light' : t === 'light' ? 'dark' : 'auto');
