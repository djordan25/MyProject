import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { newAwards, type Award } from '../lib/awards';
import { buzz } from '../lib/haptics';
import { currentProgress, progress, useProgress } from '../lib/progress';
import { usePlaying } from '../lib/playing';
import { holdUpdate } from '../lib/update';
import AwardSeal from './AwardSeal';

/** Long enough to see that the answer was right before the award covers it. */
const PAUSE = 700;
/** How long an award that is waiting is still news. After a night's sleep it would only stand in the way of the day's cards. */
const NEWS = 60 * 60 * 1000;

/** Today's cards and a lesson's: nothing on them is timed, and an award belongs with the answer that earned it. */
const showsAtOnce = (path: string): boolean => path === '/' || path.startsWith('/learn/');

/**
 * Gives awards as they are earned and shows them full screen, those earned together on one screen. On the path's own
 * cards that is at once; anywhere else it waits until the learner leaves the page, and is not in another round, so that
 * nothing covers a quiz, a timed game or a result. One that has waited too long is not shown: it is on the Progress page.
 */
export default function AwardMoment() {
  const p = useProgress();
  const path = useLocation().pathname;
  const [waiting, setWaiting] = useState<{ award: Award; won: number }[]>([]);
  const [shown, setShown] = useState<Award[]>([]);
  const button = useRef<HTMLButtonElement>(null);
  const last = useRef(path);
  /** Whether the learner has left the page that the last award was earned on. */
  const left = useRef(false);
  const playing = usePlaying();
  const from = useRef<Element | null>(null);

  useEffect(() => {
    if (document.hidden) return; // earned in another tab, which shows it
    const now = currentProgress();
    const won = newAwards(now);
    // Progress made before there were awards earns its own without a word: a dozen at once would mean nothing.
    const quiet = now.awards === undefined;
    if (won.length || quiet) progress.giveAwards(won.map((a) => a.id));
    if (!won.length || quiet) return;
    left.current = false;
    setWaiting((w) => [...w, ...won.map((award) => ({ award, won: Date.now() }))]);
  }, [p]);

  const open = shown.length > 0;
  useEffect(() => {
    if (last.current !== path) left.current = true;
    last.current = path;
    if (!waiting.length || open || !(showsAtOnce(path) || (left.current && !playing))) return;
    const t = setTimeout(() => {
      const news = waiting.filter((w) => Date.now() - w.won < NEWS).map((w) => w.award);
      setWaiting([]);
      if (!news.length) return;
      from.current = document.activeElement;
      setShown(news);
      buzz('success');
    }, PAUSE);
    return () => clearTimeout(t);
  }, [waiting, open, path, playing]);

  // One that has not been seen yet would be lost with the page.
  useEffect(() => holdUpdate('award', waiting.length > 0 || open), [waiting, open]);

  useEffect(() => {
    if (open) button.current?.focus({ preventScroll: true });
  }, [open]);
  if (!open) return null;
  const close = () => {
    setShown([]);
    if (from.current instanceof HTMLElement) from.current.focus({ preventScroll: true });
  };
  const [only] = shown;
  return (
    <div className="award-moment" role="dialog" aria-modal="true" aria-labelledby="award-title" onKeyDown={(e) => { if (e.key === 'Escape') close(); if (e.key === 'Tab') e.preventDefault(); }}>
      {shown.length === 1 ? (
        <>
          <AwardSeal id={only.id} on />
          <h2 id="award-title">{only.title}</h2>
          <p>{only.earned}</p>
        </>
      ) : (
        <>
          <h2 id="award-title">{shown.length} awards</h2>
          <ul>
            {shown.map((a) => (
              <li key={a.id}>
                <AwardSeal id={a.id} on />
                <span><strong>{a.title}</strong> {a.earned}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <button ref={button} type="button" className="award-close" onClick={close}>Continue</button>
    </div>
  );
}
