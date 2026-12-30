import { EdIcon, EdProgressSegmented, EdSwipeCard, EdSwipeFeed } from 'editorial-ui';
import { useState, type ReactNode } from 'react';
import { useKept } from '../lib/kept';
import { isNative } from '../lib/native';
import { useWholeScreen } from '../lib/playing';
import { CardButton, toneOf, type Ground } from './Cards';
import ReminderCard from './ReminderCard';
import Seal from './Seal';
import { useCards } from './useCards';

interface Props {
  /** Said on the last card's button. */
  start: string;
  onDone: () => void;
  /** Opens the page where a tip can be left. */
  onTip: () => void;
}

/**
 * How the app works, on a few cards that work as the rest of it does, so that reading them is already using it. The
 * last one, in the phone app, says how the app is paid for.
 */
export default function Intro({ start, onDone, onTip }: Props) {
  const grounds: Ground[] = ['idea', 'objection', 'scripture', 'finish', 'read', ...(isNative ? ['recite' as const] : [])];
  const [at, setAt] = useKept('intro', () => 0);
  const [from] = useState(at);
  const ground = grounds[at];
  const last = grounds.length - 1;
  const { box, feed } = useCards(at, ground, 0);
  useWholeScreen();

  const next = (i: number) => (i === last ? <CardButton onClick={onDone}>{start}</CardButton> : <CardButton data-next="" onClick={() => feed.current?.goTo(i + 1)}>Next</CardButton>);
  const card = (i: number, label: string, body: ReactNode, actions: ReactNode = next(i)) => (
    <EdSwipeCard key={grounds[i]} tone={toneOf(grounds[i])} className={`fcard on-${grounds[i]}`} label={label} eyebrow={i === last && isNative ? 'One last thing' : 'How it works'} actions={actions}>
      {body}
    </EdSwipeCard>
  );
  const header = (
    <div className="rhead">
      <div className="rbar"><EdProgressSegmented segments={grounds.length} filled={at + 1} ariaLabel="How it works" valueText={`${at + 1} of ${grounds.length}`} /></div>
      {at < last && <button type="button" className="intro-skip" onClick={onDone}>Skip</button>}
    </div>
  );
  return (
    <div ref={box} className="feed round intro">
      <EdSwipeFeed ref={feed} label="How it works" defaultIndex={from} onIndexChange={setAt} header={header} headerTone={toneOf(ground)} headerClassName={`on-${ground}`} pageKeys>
        {card(0, 'One card at a time', (
          <>
            <div className="intro-swipe" aria-hidden><i /><i /><i><EdIcon name="ChevronUp" size="lg" /></i></div>
            <h2>One card at a time</h2>
            <p className="flead">Each card has one thing to read, answer or decide. Swipe up for the next.</p>
          </>
        ))}
        {card(1, 'Answer before you look', (
          <>
            <p className="fbubble small"><span>That’s just your opinion.</span></p>
            <p className="freply">What would you say?</p>
            <h2>Answer before you look</h2>
            <p className="flead">Say your answer out loud, then compare it with a strong one. You remember more by trying first than by reading it again.</p>
          </>
        ))}
        {card(2, 'A path, one step at a time', (
          <>
            <div className="intro-path" aria-hidden><i className="done"><EdIcon name="Check" size="md" /></i><i className="here"><EdIcon name="BookOpen" size="lg" /></i><i><EdIcon name="Lock" size="sm" /></i></div>
            <h2>A path, one step at a time</h2>
            <p className="flead">Lessons follow a path, each building on the last. Today’s cards walk you along it. To see where you are, or to go further, open Path.</p>
          </>
        ))}
        {card(3, 'A few minutes, then you’re done', (
          <>
            <h2>A few minutes, then you’re done</h2>
            <p className="flead">Each day’s cards are picked for you: what is due for review, then something new. What you miss comes back sooner. When you have finished, the app says so.</p>
            <ReminderCard offer brief />
          </>
        ))}
        {card(4, 'A tool, not a substitute', (
          <>
            <div className="intro-beyond" aria-hidden><i><EdIcon name="BookOpen" size="lg" /></i><i><EdIcon name="Users" size="lg" /></i><i><EdIcon name="MessagesSquare" size="lg" /></i></div>
            <h2>A tool, not a substitute</h2>
            <p className="flead">This app helps you practice. It can’t replace reading your Bible, praying, being part of a church, or talking with real people. Let it send you back to them.</p>
          </>
        ))}
        {isNative && card(5, 'Free for everyone', (
          <>
            <Seal size={72} />
            <h2>Free for everyone</h2>
            <p className="flead">No ads, no account, and no lesson costs anything. If you’d like to help make projects like this possible, you can leave a tip. It’s never required.</p>
          </>
        ), <>{next(5)}<CardButton variant="secondary" onClick={onTip}>Leave a tip</CardButton></>)}
      </EdSwipeFeed>
    </div>
  );
}
