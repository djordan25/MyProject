import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { useLocation } from 'react-router-dom';

const kept = new Map<string, unknown>();
/** Enough for the last dozen or so pages. */
const MOST = 40;

/**
 * State that is still there when the learner comes back to a page with the back button. A round's cards and answers are
 * kept this way, so that a look at a lesson does not start the round again. A new visit to the page starts afresh.
 */
export function useKept<T>(name: string, first: () => T): [T, Dispatch<SetStateAction<T>>] {
  const { key, pathname, search } = useLocation();
  const place = `${name} ${key} ${pathname}${search}`;
  const [value, setValue] = useState<T>(() => (kept.has(place) ? (kept.get(place) as T) : first()));
  useEffect(() => {
    kept.delete(place); // moves it to the end: the oldest go first
    kept.set(place, value);
    if (kept.size > MOST) kept.delete(kept.keys().next().value!);
  }, [place, value]);
  return [value, setValue];
}
