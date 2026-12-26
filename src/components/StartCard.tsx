import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdSwipeCard } from 'editorial-ui';
import { CardButton, toneOf, type Ground } from './Cards';

interface Props {
  /** The card of the feed whose color it takes. */
  on: Ground;
  /** Names it for screen readers. */
  label: string;
  eyebrow: ReactNode;
  to: string;
  state?: unknown;
  button: string;
  /** Shows the edges of more cards behind it. */
  deck?: boolean;
  children: ReactNode;
}

/** The one bold card at the top of a page that is otherwise calm. It looks like the feed's, and a tap anywhere on it follows its button. */
export default function StartCard({ on, label, eyebrow, to, state, button, deck = false, children }: Props) {
  return (
    <div className={`start${deck ? ' deck' : ''}`}>
      <EdSwipeCard
        tone={toneOf(on)} className={`on-${on}`} animateChanges={false} label={label} eyebrow={eyebrow}
        actions={<CardButton asChild><Link to={to} state={state}>{button}</Link></CardButton>}
      >
        {children}
      </EdSwipeCard>
    </div>
  );
}
