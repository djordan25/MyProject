import { Link, useParams } from 'react-router-dom';
import { getTrack, ownTopics, subtracksOf, type Track } from '../content';
import NextCard from '../components/NextCard';
import Road from '../components/Road';
import Seal from '../components/Seal';
import StartCard from '../components/StartCard';
import Tile from '../components/Tile';
import TopicIcon from '../components/TopicIcon';
import { iconFor } from '../lib/icons';
import { nextIn, nextLink, type NextUp } from '../lib/nextUp';
import { trackRank } from '../lib/path';
import { useAudience } from '../lib/profile';
import { useProgress } from '../lib/progress';
import { trackSeals } from '../lib/trackProgress';
import NotFound from './NotFound';

export default function TrackPage() {
  const track = getTrack(useParams().trackId);
  return track ? <OneTrack key={track.id} track={track} /> : <NotFound />;
}

/** Where on this track the step to take now is. The page is already headed by the track's name. */
function whereIn({ sections }: Track, next: NextUp, { cleared, total }: { cleared: number; total: number }): string {
  if (sections.length === 1 || next.kind === 'exam') return `Step ${cleared + 1} of ${total}`;
  if (next.kind === 'boss') return `Section ${next.step.sectionIndex + 1} of ${sections.length}`;
  const i = sections.findIndex((s) => s.topicIds.includes(next.topic.id));
  return `Section ${i + 1}: ${sections[i].title}`;
}

/** One track: the step to take now, then the whole road, folded to the part the learner is on. */
function OneTrack({ track }: { track: Track }) {
  const p = useProgress();
  const audience = useAudience();
  const parent = getTrack(track.parent);
  const subs = subtracksOf(track);
  const rank = trackRank(p, track);
  const seals = trackSeals(p, track);
  const next = nextIn(track, p, audience);
  return (
    <>
      <Link to={parent ? `/track/${parent.id}` : '/path'} className="back">← {parent ? parent.title : 'All tracks'}</Link>
      <h1 className="track-title"><TopicIcon glyph={track.icon} size="lg" /> {track.title}</h1>
      {(parent || !rank.cleared) && <p className="muted">{track.summary}</p>}
      {rank.cleared > 0 && (
        <p className="track-line">
          <span className="rank-chip">{rank.name}</span>
          <span className="muted">{rank.cleared} of {rank.total} steps cleared{seals.sealed > 0 && ` · ${seals.sealed === seals.total ? 'every lesson' : seals.sealed} sealed`}</span>
          {seals.sealed === seals.total && <Seal tone="track" size={20} />}
        </p>
      )}
      {next ? (
        <NextCard next={next} where={whereIn(track, next, rank)} />
      ) : (
        <StartCard on="finish" label="Track complete" eyebrow="Track complete" to={`/practice?track=${track.id}`} button="Practice this track">
          <h2>Every step is cleared</h2>
          <p className="flead">Final exam passed, best {Math.round(p.exams[track.id] * 100)}%. A little practice keeps it fresh.</p>
        </StartCard>
      )}
      {track.sections.length === 1 && <p className="muted road-line">{track.sections[0].description}</p>}
      <Road track={track} here={next ? nextLink(next) : undefined} />
      <div className="section-head"><h2>Practice this {parent ? 'sub-track' : 'track'}</h2></div>
      <div className="tiles">
        <Tile to={`/practice?track=${track.id}`} icon="MessagesSquare" on="objection">Answer objections</Tile>
        <Tile to={`/quiz?track=${track.id}`} icon="ListChecks" on="choice">Mixed quiz</Tile>
        {(parent ?? track).id === 'islam' && <Tile to="/glossary" icon="BookA">Glossary</Tile>}
      </div>
      {subs.length > 0 && (
        <>
          <div className="section-head"><h2>Who are you talking to?</h2></div>
          <p className="muted">Muslims do not all accept the same sources or beliefs. Each group has a sub-track of its own, with its own exam.</p>
          <div className="tiles">
            {subs.map((sub) => {
              const { cleared, total } = trackRank(p, sub);
              const lessons = ownTopics(sub).length;
              return <Tile key={sub.id} to={`/track/${sub.id}`} icon={iconFor(sub.icon)} note={cleared ? `${cleared} of ${total} steps` : `${lessons} lesson${lessons === 1 ? '' : 's'}`}>{sub.title}</Tile>;
            })}
          </div>
        </>
      )}
    </>
  );
}
