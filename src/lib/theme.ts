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

/** The color a page runs up behind the status bar, and whether light text is needed on it. */
export type Tone = { color: string; dark: boolean };
type Ask = () => Tone | null;
const tones: { ask: Ask; over: boolean }[] = [];

/**
 * Lets a page color the top of the screen until the function this returns is called. It is asked again whenever the
 * theme changes. What lies `over` the page is asked instead of the page under it.
 */
export function colorTop(ask: Ask, over = false): () => void {
  const mine = { ask, over };
  tones.push(mine);
  paint();
  return () => {
    tones.splice(tones.indexOf(mine), 1);
    paint();
  };
}

/** EditorialUI switches on data-theme, so 'auto' resolves the device setting to light or dark and follows changes. */
function paint() {
  const resolved = current === 'auto' ? (dark() ? 'dark' : 'light') : current;
  document.documentElement.dataset.theme = resolved;
  const own = (tones.find((t) => t.over) ?? tones.at(-1))?.ask();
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
