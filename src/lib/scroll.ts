import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** A topic's tabs share one page, so moving between them leaves the page where it is. */
const pageOf = (path: string) => path.replace(/^(\/topic\/[^/]+)\/.*/, '$1');

/** Opens each page at its top, and returns to where the learner was when they go back. */
export function useScrollPlace(): void {
  const { pathname, key } = useLocation();
  const kind = useNavigationType();
  const page = pageOf(pathname);
  const spots = useRef(new Map<string, number>());
  const here = useRef('');
  const last = useRef(page);

  useEffect(() => {
    const note = () => spots.current.set(here.current, window.scrollY);
    window.addEventListener('scroll', note, { passive: true });
    return () => window.removeEventListener('scroll', note);
  }, []);

  useLayoutEffect(() => {
    here.current = `${key} ${page}`;
    if (last.current === page) return;
    last.current = page;
    window.scrollTo(0, kind === 'POP' ? (spots.current.get(here.current) ?? 0) : 0);
  }, [key, page, kind]);
}
