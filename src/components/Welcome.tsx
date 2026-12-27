import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { EdSwipeCard } from 'editorial-ui';
import { buzz } from '../lib/haptics';
import { useWholeScreen } from '../lib/playing';
import { setAudience, type Audience } from '../lib/profile';
import { colorTop } from '../lib/theme';
import Audiences, { WHATEVER, WHY } from './Audiences';
import Opening from './Opening';
import Seal from './Seal';
import { topTone } from './useCards';

interface Props {
  /** The answer just given. The screen then lifts off the cards it has opened, and says when it has `gone`. */
  chosen: Audience | null;
  onGone: () => void;
}

/** Whether the opening has been watched. Someone who looks at another page and comes back goes straight to the question. */
let watched = false;

/** The first screens: what the app is for, and then the one question that decides what it shows first, with the reason for asking. */
export default function Welcome({ chosen, onGone }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const question = useRef<HTMLHeadingElement>(null);
  const asked = useId();
  // The question is put under the opening as that starts to lift.
  const [opening, setOpening] = useState<'on' | 'lifting' | 'gone'>(watched ? 'gone' : 'on');
  const begin = () => {
    if (opening !== 'on') return;
    watched = true;
    buzz('tap');
    setOpening('lifting');
  };
  useLayoutEffect(() => {
    if (opening === 'lifting') question.current?.focus({ preventScroll: true });
  }, [opening]);
  // On a phone it has the whole screen until it is answered. The tabs are back under it before it lifts.
  useWholeScreen(chosen === null);
  const gone = opening === 'gone';
  useEffect(() => colorTop(() => topTone(box.current, box.current?.querySelector<HTMLElement>('article'), true), true), [gone]);
  // In case it is never told that it has moved away, as when the app is put aside meanwhile.
  useEffect(() => {
    if (chosen === null) return undefined;
    const late = setTimeout(onGone, 1500);
    return () => clearTimeout(late);
  }, [chosen]);
  // The answer is marked at once. The cards it opens take a moment to make, so they are made once it has been. It is
  // kept even if the screen is left before then.
  const [picked, setPicked] = useState<Audience | null>(null);
  useEffect(() => {
    if (picked === null) return undefined;
    let kept = false;
    const keep = () => {
      if (!kept) setAudience(picked);
      kept = true;
    };
    const soon = setTimeout(keep, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220);
    return () => {
      clearTimeout(soon);
      keep();
    };
  }, [picked]);
  const choose = (a: Audience) => {
    buzz('tap');
    setPicked(a);
  };
  return (
    <div ref={box} className={`welcome${chosen ? ' chosen' : ''}${gone ? '' : ' covered'}`} onAnimationEnd={(e) => e.target === e.currentTarget && e.animationName === 'welcome-lift' && onGone()}>
      {!gone && <Opening lifting={opening === 'lifting'} onStart={begin} onGone={() => setOpening('gone')} />}
      {opening !== 'on' && <EdSwipeCard
        tone="brand" className="on-idea" animateChanges={false} label="Who are you preparing to talk with?"
        eyebrow={<><span className="welcome-brand"><Seal size={26} /> Apologetics Trainer</span><span className="welcome-hello">Welcome</span></>}
        actions={
          <>
            <Audiences asked={asked} chosen={chosen ?? picked} onChoose={choose} />
            <p className="fnote">{WHATEVER}</p>
          </>
        }
      >
        <h1 ref={question} id={asked} tabIndex={-1}>Who are you preparing to talk with?</h1>
        <p className="flead">{WHY}</p>
      </EdSwipeCard>}
    </div>
  );
}
