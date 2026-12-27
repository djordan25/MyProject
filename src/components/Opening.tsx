import { EdSwipeCard } from 'editorial-ui';
import { useEffect, useLayoutEffect, useRef, type MouseEvent } from 'react';
import { CardButton, toneOf } from './Cards';
import Seal from './Seal';

const ASKED = ['Who made God?', 'Hasn’t the Bible been changed?', 'Why does God allow suffering?'];

interface Props {
  /** It has been read, and is on its way up. */
  lifting: boolean;
  onStart: () => void;
  /** It has moved away. */
  onGone: () => void;
}

/**
 * What the app is for, told in a few seconds the first time it is opened. The red of the shield on the phone's own launch
 * screen floods out until it fills this one, questions come in one after another, and an answer follows. A tap
 * shows the rest at once.
 */
export default function Opening({ lifting, onStart, onGone }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  // The mark flies to the place of the small one beside the app's name, wherever that is on this screen.
  useLayoutEffect(() => {
    const to = box.current?.querySelector('.welcome-brand .seal')?.getBoundingClientRect();
    const from = box.current?.getBoundingClientRect();
    if (!to?.width || !from || !mark.current) return;
    mark.current.style.setProperty('--to', `${to.left + to.width / 2 - from.left - from.width / 2}px ${to.top + to.height / 2 - from.top - from.height / 2}px`);
    mark.current.style.setProperty('--small', String(to.width / mark.current.offsetWidth));
    mark.current.style.setProperty('--end', '1');
  }, []);

  // In case it is never told that it has moved away, as when the app is put aside meanwhile.
  useEffect(() => {
    if (!lifting) return undefined;
    const late = setTimeout(onGone, 1500);
    return () => clearTimeout(late);
  }, [lifting]);

  // A tap during it shows the rest at once. That tap does nothing else, since the button it may land on was not there to see.
  const hurried = useRef(false);
  const hurry = () => {
    const button = box.current?.querySelector('button');
    hurried.current = !lifting && !!button && Number(getComputedStyle(button).opacity) < 0.6;
    if (hurried.current) box.current?.getAnimations({ subtree: true }).forEach((a) => a.finish());
  };
  const swallow = (e: MouseEvent) => {
    if (hurried.current) e.stopPropagation();
    hurried.current = false;
  };
  return (
    <div
      ref={box} className={`opening${lifting ? ' lifting' : ''}`} onPointerDownCapture={hurry} onClickCapture={swallow}
      onAnimationEnd={(e) => e.target === e.currentTarget && e.animationName === 'welcome-lift' && onGone()}
    >
      <div className="opening-mark red" aria-hidden><Seal size={512} /></div>
      <EdSwipeCard
        tone={toneOf('objection')} className="on-objection" animateChanges={false} label="Welcome"
        eyebrow={<><span className="welcome-brand"><Seal size={26} /> <b>Apologetics Trainer</b></span><span className="welcome-hello">Welcome</span></>}
        actions={<CardButton onClick={onStart}>Get started</CardButton>}
      >
        <div className="opening-talk" aria-hidden>
          {ASKED.map((q) => <p key={q} className="fbubble small"><span>{q}</span></p>)}
          <p className="freply">I’m glad you asked.</p>
        </div>
        <h1>Be ready with an answer</h1>
        <p className="flead">Learn the arguments and practice answering real objections, a few minutes at a time.</p>
      </EdSwipeCard>
      <div ref={mark} className="opening-mark white" aria-hidden><Seal size={512} /></div>
    </div>
  );
}
