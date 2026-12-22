import { Link } from 'react-router-dom';
import { EdIcon } from 'editorial-ui';
import type { Track } from '../content';
import { examLength, examLessons, examStatus, loadAttempt } from '../lib/exam';
import { useProgress } from '../lib/progress';

/** The track exam as a list row: locked, open or passed. */
export default function ExamRow({ track, next = false, named = false }: { track: Track; next?: boolean; named?: boolean }) {
  const { state, best, left } = examStatus(useProgress(), track);
  const started = state !== 'locked' && loadAttempt(track.id);
  const score = `best ${Math.round(best * 100)}%`;
  const body = (
    <>
      <span className={`boss-tile ${state}`}>
        <EdIcon name={state === 'locked' ? 'Lock' : state === 'cleared' ? 'Trophy' : 'GraduationCap'} size="sm" aria-hidden />
      </span>
      <span className="list-row-body">
        {next && <span className="eyebrow next-up">Next up</span>}
        <span className="list-row-title">{named ? `${track.title}: final exam` : 'Final exam'}</span>
        <span className="list-row-meta">
          <span>
            {state === 'locked'
              ? `Locked · ${left} step${left === 1 ? '' : 's'} of the path still to clear`
              : started
                ? `In progress · ${started.answers.length} of ${started.items.length} answered`
                : state === 'cleared'
                  ? `Passed · ${score}`
                  : `${examLength(examLessons(track).length)} questions from every lesson${best ? ` · ${score}` : ''}`}
          </span>
        </span>
      </span>
    </>
  );
  if (state === 'locked') return <div className="list-row locked boss" aria-disabled="true">{body}</div>;
  return (
    <Link to={`/exam/${track.id}`} className={`list-row boss${next ? ' next' : ''}`}>
      {body}
      <span aria-hidden className="muted">›</span>
    </Link>
  );
}
