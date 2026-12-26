import { Link } from 'react-router-dom';
import { EdIcon } from 'editorial-ui';
import { dueByTrack, dueLabel, dueTotal, dueVerses } from '../lib/due';
import { useProgress } from '../lib/progress';
import TopicIcon from './TopicIcon';

/** What is due for review now, track by track, each row starting a round of just those items. Not shown when it is all of one kind. */
export default function DueCard() {
  const p = useProgress();
  const rows = dueByTrack(p);
  const verses = dueVerses(p).length;
  if (rows.length + (verses ? 1 : 0) < 2) return null;
  return (
    <section>
      <div className="section-head">
        <h2>What’s due</h2>
        <span className="mono muted">{rows.reduce((n, r) => n + dueTotal(r.due), verses)} due</span>
      </div>
      <div className="list">
        {rows.map(({ track, due }) => (
          <Link key={track.id} to={`/due/${track.id}`} className="list-row">
            <TopicIcon glyph={track.icon} />
            <span className="list-row-body">
              <span className="list-row-title">{track.title}</span>
              <span className="list-row-meta"><span>{dueLabel(due)}</span></span>
            </span>
            <span aria-hidden className="muted">›</span>
          </Link>
        ))}
        {verses > 0 && (
          <Link to="/verses/practice?due=1" className="list-row">
            <span className="topic-icon" aria-hidden><EdIcon name="Bookmark" size="md" /></span>
            <span className="list-row-body">
              <span className="list-row-title">Memory verses</span>
              <span className="list-row-meta"><span>{verses} verse{verses === 1 ? '' : 's'}</span></span>
            </span>
            <span aria-hidden className="muted">›</span>
          </Link>
        )}
      </div>
    </section>
  );
}
