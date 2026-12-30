import { useEffect, useRef } from 'react';

const APP = 'Apologetics Trainer';

/**
 * Names the page in the browser's tab, and moves a screen reader to its heading when the learner goes to another one,
 * which is otherwise silent. A page that has put the keyboard somewhere itself is left alone, and so are the cards.
 */
export function usePageNamed(path: string, cards: boolean): void {
  const last = useRef(path);
  useEffect(() => {
    const heading = path === '/' ? null : document.querySelector<HTMLElement>('main h1');
    document.title = heading ? `${heading.textContent!.trim()} · ${APP}` : APP;
    if (last.current === path) return;
    last.current = path;
    if (!heading || cards || document.activeElement?.closest('main, [role="dialog"]')) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [path, cards]);
}
