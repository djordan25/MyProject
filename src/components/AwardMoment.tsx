import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { newAwards, type Award } from '../lib/awards';
import { buzz } from '../lib/haptics';
import { currentProgress, progress, useProgress } from '../lib/progress';
import AwardSeal from './AwardSeal';

/** Long enough to see that the answer was right before the award covers it. */
const PAUSE = 700;

/**
 * Gives awards as they are earned and shows each one full screen. On the feed that is at once; anywhere else it waits
 * until the learner leaves the page, so that nothing covers a quiz, a timed game or a result.
 */
export default function AwardMoment() {
  const p = useProgress();
  const path = useLocation().pathname;
  const [queue, setQueue] = useState<Award[]>([]);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const last = useRef(path);
  const from = useRef<Element | null>(null);

  useEffect(() => {
    if (document.hidden) return; // earned in another tab, which shows it
    const now = currentProgress();
    const won = newAwards(now);
    // Progress made before there were awards earns its own without a word: a dozen at once would mean nothing.
    const quiet = now.awards === undefined;
    if (won.length || quiet) progress.giveAwards(won.map((a) => a.id));
    if (won.length && !quiet) setQueue((q) => [...q, ...won]);
  }, [p]);

  useEffect(() => {
    const moved = last.current !== path;
    last.current = path;
    if (!queue.length || open || (path !== '/' && !moved)) return;
    const t = setTimeout(() => {
      from.current = document.activeElement;
      setOpen(true);
      buzz('success');
    }, PAUSE);
    return () => clearTimeout(t);
  }, [queue, open, path]);

  const award = open ? queue[0] : undefined;
  useEffect(() => {
    if (award) button.current?.focus({ preventScroll: true });
  }, [award]);
  if (!award) return null;
  const close = () => {
    setQueue((q) => q.slice(1));
    if (queue.length > 1) return;
    setOpen(false);
    if (from.current instanceof HTMLElement) from.current.focus({ preventScroll: true });
  };
  return (
    <div className="award-moment" role="dialog" aria-modal="true" aria-labelledby="award-title" onKeyDown={(e) => { if (e.key === 'Escape') close(); if (e.key === 'Tab') e.preventDefault(); }}>
      <AwardSeal key={award.id} id={award.id} on />
      <h2 id="award-title">{award.title}</h2>
      <p>{award.earned}</p>
      <button ref={button} type="button" className="award-close" onClick={close}>Continue</button>
    </div>
  );
}
