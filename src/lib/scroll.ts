import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** A topic's tabs share one page, so moving between them leaves the page where it is. */
const pageOf = (path: string) => path.replace(/^(\/topic\/[^/]+)\/.*/, '$1');

/**
 * Opens each page at its top, and returns to where the learner was when they go back. While cards fill the screen
 * (`feeding`) the page behind them has no length to scroll, so on closing a round its place waits until they are gone.
 */
export function useScrollPlace(feeding: boolean): void {
  const { pathname, key } = useLocation();
  const kind = useNavigationType();
  const page = pageOf(pathname);
  const spots = useRef(new Map<string, number>());
  const here = useRef('');
  const last = useRef(page);
  const wanted = useRef<number | null>(null);

  useEffect(() => {
    const note = () => spots.current.set(here.current, window.scrollY);
    window.addEventListener('scroll', note, { passive: true });
    return () => window.removeEventListener('scroll', note);
  }, []);

  useLayoutEffect(() => {
    here.current = `${key} ${page}`;
    if (last.current !== page) wanted.current = kind === 'POP' ? (spots.current.get(here.current) ?? 0) : 0;
    last.current = page;
    if (feeding || wanted.current === null) return;
    window.scrollTo(0, wanted.current);
    wanted.current = null;
  }, [key, page, kind, feeding]);
}
