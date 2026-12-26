import { Link } from 'react-router-dom';
import { EdButton, EdIcon } from 'editorial-ui';
import { dueByTrack, dueLabel, dueTotal } from '../lib/due';
import { isDue, useProgress } from '../lib/progress';
import { verseId } from '../lib/verses';
import TopicIcon from './TopicIcon';

/** What is due for review now, track by track, each row starting a round of just those items. */
export default function DueCard() {
  const p = useProgress();
  const rows = dueByTrack(p);
  const verses = p.verses.filter((r) => isDue(p, verseId(r))).length;
  const total = rows.reduce((n, r) => n + dueTotal(r.due), 0);
  return (
    <section>
      <div className="progress-head">
        <h2>What’s due</h2>
        <span className="mono muted">{total + verses} due</span>
      </div>
      {total + verses === 0 ? (
        <p className="muted">Nothing is due right now. What you practice comes back here when it is time to review it, and anything you miss comes back at once.</p>
      ) : (
        <>
          <p className="muted">Things you have practiced that are ready for review. Today’s cards bring back a few each day; start a round here to clear more.</p>
          <div className="list">
            {rows.map(({ track, due }) => (
              <Link key={track.id} to={`/due/${track.id}`} className="list-row">
                <TopicIcon glyph={track.icon} size="sm" />
                <span className="list-row-body">
                  <span className="list-row-title">{track.title}</span>
                  <span className="list-row-meta"><span>{dueLabel(due)}</span></span>
                </span>
                <span aria-hidden className="muted">›</span>
              </Link>
            ))}
            {verses > 0 && (
              <Link to="/verses/practice?due=1" className="list-row">
                <EdIcon name="Bookmark" size="md" aria-hidden />
                <span className="list-row-body">
                  <span className="list-row-title">Memory verses</span>
                  <span className="list-row-meta"><span>{verses} verse{verses === 1 ? '' : 's'}</span></span>
                </span>
                <span aria-hidden className="muted">›</span>
              </Link>
            )}
          </div>
          {rows.length > 1 && (
            <div className="row end">
              <EdButton asChild variant="primary"><Link to="/due">Practice across all tracks</Link></EdButton>
            </div>
          )}
        </>
      )}
    </section>
  );
}
