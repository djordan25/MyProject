import { useLayoutEffect, useRef, useState } from 'react';
import Feed from '../components/Feed';
import Welcome from '../components/Welcome';
import { useAudience } from '../lib/profile';

/** Today's cards. On a first visit the welcome lies over them, and lifts away once its question is answered. */
export default function Home() {
  const audience = useAudience();
  const [greeting, setGreeting] = useState(audience === null);
  const box = useRef<HTMLDivElement>(null);
  const welcoming = greeting || audience === null;
  const opening = welcoming && audience !== null;
  // The keyboard and screen readers go on to the first card at once.
  useLayoutEffect(() => {
    if (opening) box.current?.querySelector<HTMLElement>('.feed [aria-posinset]')?.focus({ preventScroll: true });
  }, [opening]);
  return (
    <div ref={box} className={`home${opening ? ' opening' : ''}`}>
      {!welcoming && <h1 className="sr-only">Today’s cards</h1>}
      {audience && <Feed key={audience} audience={audience} />}
      {welcoming && <Welcome chosen={audience} onGone={() => setGreeting(false)} />}
    </div>
  );
}
