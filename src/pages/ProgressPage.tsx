import { Link } from 'react-router-dom';
import { EdIcon } from 'editorial-ui';
import { subtracksOf, topLevelTracks } from '../content';
import Awards from '../components/Awards';
import DueCard from '../components/DueCard';
import Standing from '../components/Standing';
import TrackRow from '../components/TrackRow';
import { useProgress } from '../lib/progress';
import { trackCompletion } from '../lib/trackProgress';

/** How the learner is doing, and what is ready for review. Lesson by lesson, that is on each track's own page. */
export default function ProgressPage() {
  const p = useProgress();
  const logged = p.conversations.length;
  // Every track, and the sub-tracks the learner has begun.
  const tracks = topLevelTracks.flatMap((t) => [t, ...subtracksOf(t).filter((s) => trackCompletion(p, s) > 0)]);
  return (
    <>
      <div className="page-head">
        <h1>Your progress</h1>
        <Link to="/settings" className="gear" aria-label="Settings"><EdIcon name="Settings" size="md" aria-hidden /></Link>
      </div>
      <Standing />
      <DueCard />
      <Awards />
      <div className="section-head"><h2>Tracks</h2></div>
      <div className="list">
        {tracks.map((t) => <TrackRow key={t.id} track={t} short />)}
      </div>
      <div className="list">
        <Link to="/journal" className="list-row">
          <span className="topic-icon" aria-hidden><EdIcon name="NotebookPen" size="md" /></span>
          <span className="list-row-body">
            <span className="list-row-title">Conversations</span>
            <span className="list-row-summary">{logged ? `${logged} logged` : 'Keep a private record of real ones'}</span>
          </span>
          <span aria-hidden className="muted">›</span>
        </Link>
      </div>
    </>
  );
}
