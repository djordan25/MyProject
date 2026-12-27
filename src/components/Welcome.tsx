import { useEffect, useId, useRef, useState } from 'react';
import { EdSwipeCard } from 'editorial-ui';
import { buzz } from '../lib/haptics';
import { useWholeScreen } from '../lib/playing';
import { setAudience, type Audience } from '../lib/profile';
import { colorTop } from '../lib/theme';
import Audiences from './Audiences';
import Seal from './Seal';
import { topTone } from './useCards';

interface Props {
  /** The answer just given. The screen then lifts off the cards it has opened, and says when it has `gone`. */
  chosen: Audience | null;
  onGone: () => void;
}

/** The first screen: what the app is for, and the one question that decides what it shows first. A card like the feed's. */
export default function Welcome({ chosen, onGone }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const asked = useId();
  // On a phone it has the whole screen until it is answered. The tabs are back under it before it lifts.
  useWholeScreen(chosen === null);
  useEffect(() => colorTop(() => topTone(box.current, box.current?.querySelector<HTMLElement>('article'), true), true), []);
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
    <div ref={box} className={`welcome${chosen ? ' chosen' : ''}`} onAnimationEnd={(e) => e.target === e.currentTarget && e.animationName === 'welcome-lift' && onGone()}>
      <EdSwipeCard
        tone="brand" className="on-idea" animateChanges={false} label="Welcome"
        eyebrow={<><span className="welcome-brand"><Seal size={26} /> Apologetics Trainer</span><span className="welcome-hello">Welcome</span></>}
        actions={
          <>
            <h2 id={asked}>Who are you preparing to talk with?</h2>
            <Audiences asked={asked} chosen={chosen ?? picked} onChoose={choose} />
            <p className="fnote">This puts the right lessons first. You can change it any time in Settings.</p>
          </>
        }
      >
        <h1>Be ready with an answer</h1>
        <p className="flead">Learn the arguments and practice answering real objections, a few minutes at a time.</p>
      </EdSwipeCard>
    </div>
  );
}
