import { Link } from 'react-router-dom';
import NextCard from '../components/NextCard';
import Onboarding from '../components/Onboarding';
import PathHelp from '../components/PathHelp';
import Road from '../components/Road';
import StartCard from '../components/StartCard';
import TrackRow from '../components/TrackRow';
import { nextLink, nextUp, stepNumber } from '../lib/nextUp';
import { trackRank } from '../lib/path';
import { AUDIENCES, orderedTracks, useAudience } from '../lib/profile';
import { useProgress } from '../lib/progress';

/** The guided path: the step to take now, how the path works, the road the learner is on, then the other tracks in the order that suits whom they are preparing to talk with. */
export default function PathPage() {
  const p = useProgress();
  const audience = useAudience();
  if (!audience) return <><h1>Your path</h1><Onboarding /></>;
  const next = nextUp(p, audience);
  const rank = next && trackRank(p, next.track);
  return (
    <>
      <h1>Your path</h1>
      {next && rank ? (
        <NextCard next={next} where={`${next.track.title} · step ${stepNumber(p, next)} of ${rank.total}`} />
      ) : (
        <StartCard on="finish" label="Path complete" eyebrow="Path complete" to="/" button="Go to today’s cards">
          <h2>Every step is cleared</h2>
          <p className="flead">Today’s cards keep what you have learned fresh.</p>
        </StartCard>
      )}
      <PathHelp />
      {next && rank && (
        <>
          <div className="section-head"><h2>{next.track.title}</h2><span className="muted">{rank.cleared} of {rank.total} steps</span></div>
          <Road track={next.track} here={nextLink(next)} />
        </>
      )}
      <div className="section-head"><h2>{next ? 'Other tracks' : 'Tracks'}</h2></div>
      <div className="list">
        {orderedTracks(audience).filter((t) => t !== next?.track).map((t) => <TrackRow key={t.id} track={t} />)}
      </div>
      <p className="focus-line">Preparing for <strong>{AUDIENCES.find((a) => a.id === audience)?.focus}</strong> · <Link to="/settings">Change</Link></p>
    </>
  );
}
