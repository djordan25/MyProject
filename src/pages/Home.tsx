import { useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Feed from '../components/Feed';
import Intro from '../components/Intro';
import Welcome from '../components/Welcome';
import { introDue, introSeen } from '../lib/intro';
import { useKept } from '../lib/kept';
import { useAudience } from '../lib/profile';
import { currentProgress } from '../lib/progress';

/**
 * Today's cards. On a first visit the welcome lies over them, and lifts away once its question is answered. How the app
 * works then comes first, on a few cards of its own.
 */
export default function Home() {
  const audience = useAudience();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState(audience === null);
  const [learning, setLearning] = useKept('learning', introDue); // still there on coming back from the page for tips
  const [practiced] = useState(() => currentProgress().days.length > 0); // past needing it, however this page was left before
  const [started, setStarted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const welcoming = greeting || audience === null;
  const opening = welcoming && audience !== null;
  // The keyboard and screen readers go on to the first card at once.
  useLayoutEffect(() => {
    if (opening || started) box.current?.querySelector<HTMLElement>('.feed [aria-posinset]')?.focus({ preventScroll: true });
  }, [opening, started]);
  const done = () => {
    introSeen();
    setLearning(false);
    setStarted(true);
  };
  return (
    <div ref={box} className={`home${opening || started ? ' arriving' : ''}`}>
      {!welcoming && (!learning || practiced) && <h1 className="sr-only">Today’s cards</h1>}
      {audience && (learning && !practiced
        ? <Intro start="Start today’s cards" onDone={done} onTip={() => { introSeen(); navigate('/support'); }} />
        : <Feed key={audience} audience={audience} />)}
      {welcoming && <Welcome chosen={audience} onGone={() => setGreeting(false)} />}
    </div>
  );
}
