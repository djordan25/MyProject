import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EdButton } from 'editorial-ui';
import SessionRun from '../components/SessionRun';
import { useAudience } from '../lib/profile';
import { currentProgress } from '../lib/progress';
import { buildSession } from '../lib/session';

/** Today's practice: a few due reviews, one new objection, recall items that are due, quiz questions that are due (or two new ones), then a summary. */
export default function Session() {
  const audience = useAudience();
  // Fixed when the session starts: rating cards must not reshuffle it.
  const [session] = useState(() => buildSession(currentProgress(), audience));
  return (
    <SessionRun
      session={session}
      back={{ to: '/', label: 'Home' }}
      eyebrow="Session complete"
      title="You’re more ready than yesterday"
      actions={
        <>
          <EdButton asChild variant="secondary"><Link to="/">Done for today</Link></EdButton>
          <EdButton asChild variant="primary"><Link to="/practice">Keep practicing</Link></EdButton>
        </>
      }
    />
  );
}
