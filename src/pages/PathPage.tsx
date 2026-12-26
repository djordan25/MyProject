import { Link } from 'react-router-dom';
import NextCard from '../components/NextCard';
import Onboarding from '../components/Onboarding';
import StartCard from '../components/StartCard';
import TrackRow from '../components/TrackRow';
import { nextUp } from '../lib/nextUp';
import { trackRank } from '../lib/path';
import { AUDIENCES, orderedTracks, useAudience } from '../lib/profile';
import { useProgress } from '../lib/progress';

/** The guided path: where the learner has got to, then every track in the order that suits whom they are preparing to talk with. */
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
        <NextCard next={next} where={`${next.track.title} · step ${rank.cleared + 1} of ${rank.total}`} />
      ) : (
        <StartCard on="finish" label="Path complete" eyebrow="Path complete" to="/" button="Go to today’s cards">
          <h2>Every step is cleared</h2>
          <p className="flead">Today’s cards keep what you have learned fresh.</p>
        </StartCard>
      )}
      <div className="section-head"><h2>Tracks</h2></div>
      <p className="muted">Today’s cards move you along this path too.</p>
      <div className="list">
        {orderedTracks(audience).map((t) => <TrackRow key={t.id} track={t} />)}
      </div>
      <p className="focus-line">Preparing for <strong>{AUDIENCES.find((a) => a.id === audience)?.focus}</strong> · <Link to="/settings">Change</Link></p>
    </>
  );
}
