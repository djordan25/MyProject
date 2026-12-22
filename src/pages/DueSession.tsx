import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EdButton } from 'editorial-ui';
import { getTrack, ownTopics, topics, type Track } from '../content';
import SessionRun from '../components/SessionRun';
import { dueItems, dueLabel, dueTotal } from '../lib/due';
import { currentProgress, useProgress } from '../lib/progress';
import { buildDueSession } from '../lib/session';
import NotFound from './NotFound';

/** A round of only what is due, in one track or (with no track) in all of them. Reached from the Progress page. */
export default function DueSession() {
  const { trackId } = useParams();
  const track = getTrack(trackId);
  return trackId && !track ? <NotFound /> : <DueRounds key={trackId ?? 'all'} track={track} />;
}

function DueRounds({ track }: { track?: Track }) {
  const p = useProgress();
  const scope = track ? ownTopics(track) : topics;
  const [round, setRound] = useState(0);
  // Fixed when the round starts: answers must not reshuffle it.
  const [session, setSession] = useState(() => buildDueSession(scope, currentProgress()));
  const back = { to: '/progress', label: 'Progress' };

  if (!session.drills.length && !session.recall.length && !session.quiz.length) {
    return (
      <>
        <Link to={back.to} className="back">← {back.label}</Link>
        <section className="card">
          <h1>Nothing is due</h1>
          <p className="muted">{track ? `Everything you have practiced in ${track.title}` : 'Everything you have practiced'} is up to date. It comes back here when it is time to review it.</p>
          <div className="row end"><EdButton asChild variant="primary"><Link to="/progress">Back to progress</Link></EdButton></div>
        </section>
      </>
    );
  }

  const left = dueItems(scope, p);
  const more = dueTotal(left) > 0;
  return (
    <SessionRun
      key={round}
      session={session}
      back={back}
      eyebrow={track ? `Reviews: ${track.title}` : 'Reviews: all tracks'}
      title={more ? 'Round complete' : 'All caught up'}
      note={more ? `Still due: ${dueLabel(left)}. Anything you missed stays here until you get it right.` : 'Nothing else is due here.'}
      actions={
        <>
          <EdButton asChild variant={more ? 'secondary' : 'primary'}><Link to="/progress">Back to progress</Link></EdButton>
          {more && (
            <EdButton
              variant="primary"
              onClick={() => {
                setSession(buildDueSession(scope, currentProgress()));
                setRound((r) => r + 1);
                window.scrollTo(0, 0);
              }}
            >
              Another round
            </EdButton>
          )}
        </>
      }
    />
  );
}
