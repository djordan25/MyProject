import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EdButton, EdIcon } from 'editorial-ui';
import { trackForTopic, type Topic, type Track } from '../content';
import { useProgress } from '../lib/progress';
import { stepLink, topicStarted, trackRank } from '../lib/path';
import { nextUp } from '../lib/nextUp';
import { AUDIENCES, orderedTracks, useAudience } from '../lib/profile';
import Onboarding from '../components/Onboarding';
import Emblem from '../components/Emblem';
import ProgressBar from '../components/ProgressBar';
import TrackRow from '../components/TrackRow';

interface Next {
  eyebrow: string;
  title: string;
  why: string;
  to: string;
  button: string;
  topic?: Topic;
  track?: Track;
}

/** The guided path: where the learner has got to, then every track in the order that suits whom they are preparing to talk with. */
export default function PathPage() {
  const p = useProgress();
  const audience = useAudience();
  const [changing, setChanging] = useState(false);
  if (!audience || changing) return <Onboarding current={audience} onDone={() => setChanging(false)} />;

  const tracks = orderedTracks(audience);
  const n = nextUp(p, audience);
  const next: Next | null =
    n?.kind === 'topic'
      ? { eyebrow: topicStarted(p, n.topic) ? 'You are here' : p.xp ? 'Next lesson' : 'Start here', title: n.topic.title, why: n.topic.summary, to: `/topic/${n.topic.id}`, button: topicStarted(p, n.topic) ? 'Continue the lesson' : 'Start the lesson', topic: n.topic, track: n.track ?? trackForTopic(n.topic.id) }
      : n?.kind === 'boss'
        ? { eyebrow: 'Section challenge', title: n.step.section.title, why: 'You have cleared every topic in this section. Pass the challenge to open the next one.', to: stepLink(n.step), button: 'Take the challenge', track: n.track }
        : n
          ? { eyebrow: 'Final exam', title: n.track.title, why: 'You have cleared the whole track. The exam draws on every lesson in it: score 80% to earn the seal.', to: `/exam/${n.track.id}`, button: 'Go to the exam', track: n.track }
          : null;
  const rank = next?.track ? trackRank(p, next.track) : null;

  return (
    <>
      <h1>Your path</h1>
      <p className="muted">Today’s cards follow this order. Swiping through them moves you along it, and so does working through a lesson here.</p>
      {next ? (
        <section className="card next-card">
          <div className="next-art">
            {next.topic ? <Emblem topic={next.topic} size={96} /> : <span className="next-glyph"><EdIcon name={next.to.startsWith('/exam') ? 'GraduationCap' : 'Swords'} size="lg" aria-hidden /></span>}
          </div>
          <div className="eyebrow">{next.eyebrow}</div>
          <h2>{next.title}</h2>
          <p className="next-why">{next.why}</p>
          <EdButton asChild variant="primary" size="lg">
            <Link to={next.to}>{next.button} <EdIcon name="ArrowRight" size="sm" aria-hidden /></Link>
          </EdButton>
          {rank && next.track && (
            <Link to={`/track/${next.track.id}`} className="next-progress">
              <span>{next.track.title} · step {Math.min(rank.cleared + 1, rank.total)} of {rank.total}</span>
              <ProgressBar value={rank.cleared / rank.total} label={`${rank.cleared} of ${rank.total} steps cleared`} />
              <span className="go">See the whole path →</span>
            </Link>
          )}
        </section>
      ) : (
        <section className="card next-card">
          <div className="eyebrow">Path complete</div>
          <h2>Every step is cleared</h2>
          <p className="next-why">Today’s cards keep what you have learned fresh.</p>
          <EdButton asChild variant="primary" size="lg"><Link to="/">Go to today’s cards <EdIcon name="ArrowRight" size="sm" aria-hidden /></Link></EdButton>
        </section>
      )}
      <div className="section-head"><h2>Tracks</h2></div>
      <div className="list">
        {tracks.map((t) => <TrackRow key={t.id} track={t} />)}
      </div>
      <p className="focus-line">
        Preparing for <strong>{AUDIENCES.find((a) => a.id === audience)?.focus}</strong> ·{' '}
        <button type="button" className="link-btn" onClick={() => setChanging(true)}>Change</button>
      </p>
    </>
  );
}
