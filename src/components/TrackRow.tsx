import { Link } from 'react-router-dom';
import { EdProgressMeter } from 'editorial-ui';
import { subtracksOf, topicsInTrack, type Track } from '../content';
import { useProgress } from '../lib/progress';
import { trackCompletion, trackSeals } from '../lib/trackProgress';
import Seal from './Seal';
import TopicIcon from './TopicIcon';

/** A track as a list row: icon (or its seal), title, summary and a labeled readiness meter. A `short` one has no summary, and says how its exam went. */
export default function TrackRow({ track, short = false }: { track: Track; short?: boolean }) {
  const p = useProgress();
  const seals = trackSeals(p, track);
  const lessons = topicsInTrack(track).length;
  const subs = subtracksOf(track).length;
  const exam = p.exams[track.id];
  const pct = Math.round(trackCompletion(p, track) * 100);
  const facts = [
    `${lessons} lesson${lessons === 1 ? '' : 's'}`,
    subs > 0 && `${subs} sub-tracks`,
    seals.sealed > 0 && `${seals.sealed} sealed`,
    short && exam !== undefined && `exam ${Math.round(exam * 100)}%`,
  ];
  return (
    <Link to={`/track/${track.id}`} className="list-row">
      {seals.sealed === seals.total ? <Seal tone="track" size={40} label={`${track.title}: complete`} /> : <TopicIcon glyph={track.icon} />}
      <span className="list-row-body">
        <span className="list-row-title">{track.title}</span>
        {!short && <span className="list-row-summary">{track.summary}</span>}
        <span className="list-row-meter">
          <EdProgressMeter label={facts.filter(Boolean).join(' · ')} value={`${pct}% ready`} percent={pct} tone="brand" ariaLabel={`${track.title} readiness`} />
        </span>
      </span>
      <span aria-hidden className="muted">›</span>
    </Link>
  );
}
