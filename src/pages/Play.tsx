import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon, type EdIconName } from 'editorial-ui';
import type { Ground } from '../components/Cards';
import StartCard from '../components/StartCard';
import Tile from '../components/Tile';
import { tracks } from '../content';
import { dueItems, dueTotal, objectionsIn } from '../lib/due';
import { examNote, examStatus } from '../lib/exam';
import { bossNote, nextStep, stepLink, stepTitle, topicStarted } from '../lib/path';
import { orderedTopics, useAudience } from '../lib/profile';
import { useProgress } from '../lib/progress';
import { begunIn, drawObjections, lessonsUntil, opensIn, type GameId } from '../lib/rounds';

/** What can be practiced by itself, each in the color of the cards it is played on. Some open only once the lessons begun hold enough of what they ask about. */
const GAMES: { to: string; icon: EdIconName; title: string; on: Ground; needs?: GameId }[] = [
  { to: '/practice', icon: 'MessagesSquare', title: 'Answer objections', on: 'objection' },
  { to: '/play/volley', icon: 'Swords', title: 'Volley', on: 'reply' },
  { to: '/quiz', icon: 'ListChecks', title: 'Mixed quiz', on: 'choice' },
  { to: '/play/sound-or-weak', icon: 'Scale', title: 'Sound or weak?', on: 'judge', needs: 'sort' },
  { to: '/play/build', icon: 'Puzzle', title: 'Build the argument', on: 'build', needs: 'build' },
  { to: '/recall', icon: 'Brain', title: 'From memory', on: 'gap' },
  { to: '/play/timeline', icon: 'ListOrdered', title: 'Timeline', on: 'order', needs: 'timeline' },
  { to: '/play/where', icon: 'MapPin', title: 'Where was it?', on: 'place', needs: 'map' },
  { to: '/verses', icon: 'Bookmark', title: 'Memory verses', on: 'recite' },
];

/** The most letters in the objection on the card, where there is one so short: the button under it has to be in view on a small phone. */
const SHORT = 140;

/** More practice, for when today’s cards are done: a round of everything on one big card, then each kind by itself. */
export default function Play() {
  const p = useProgress();
  const scope = orderedTopics(useAudience());
  const lessons = begunIn(scope, p);
  const due = dueTotal(dueItems(lessons, p));
  const what = due ? `${due} due from your lessons` : !topicStarted(p, lessons[0]) ? 'From your first lesson' : lessons.length === 1 ? 'From the lesson you’ve started' : `From the ${lessons.length} lessons you’ve started`;
  const [{ objection }] = useState(() => {
    const all = objectionsIn(lessons);
    const short = all.filter((d) => d.objection.objection.length <= SHORT);
    return drawObjections(short.length ? short : all, 1, p)[0];
  });
  // Section challenges that are open now, one per track at most.
  const bosses = tracks.flatMap((t) => {
    const step = nextStep(p, t);
    return step?.kind === 'boss' && step.state === 'open' ? [step] : [];
  });
  const exams = tracks.filter((t) => examStatus(p, t).state === 'open');

  return (
    <>
      <h1>Practice</h1>
      <StartCard deck on="objection" label="A round of everything" eyebrow={<>Ten mixed cards<span className="flesson">{what}</span></>} to="/round" state={{ opening: objection.id }} button="Start a round">
        <p className={`fbubble${objection.objection.length > 90 ? ' long' : ''}`}><span>{objection.objection}</span></p>
      </StartCard>
      <div className="section-head"><h2>One thing at a time</h2></div>
      <div className="tiles">
        {GAMES.map((g) => {
          const wait = g.needs ? lessonsUntil(g.needs, scope, p) : 0;
          return <Tile key={g.to} to={g.to} icon={g.icon} on={g.on} shut={wait > 0} note={wait ? opensIn(wait) : undefined}>{g.title}</Tile>;
        })}
      </div>
      <p className="focus-line">The best practice is with a real person. Afterward, write down how it went in <Link to="/journal">Conversations</Link>.</p>
      <p className="focus-line">Every dated event in the lessons is on <Link to="/timeline">the whole timeline</Link>.</p>
      {bosses.length + exams.length > 0 && (
        <>
          <div className="section-head"><h2>Open challenges</h2></div>
          <div className="list">
            {bosses.map((b) => <Challenge key={b.key} to={stepLink(b)} icon="Swords" title={stepTitle(b)} note={bossNote(b)} />)}
            {exams.map((t) => <Challenge key={t.id} to={`/exam/${t.id}`} icon="GraduationCap" title={`${t.title}: final exam`} note={examNote(p, t)} />)}
          </div>
        </>
      )}
    </>
  );
}

/** A section challenge or a final exam that is open now. */
function Challenge({ to, icon, title, note }: { to: string; icon: EdIconName; title: string; note: string }) {
  return (
    <Link to={to} className="list-row">
      <span className="boss-tile" aria-hidden><EdIcon name={icon} size="sm" /></span>
      <span className="list-row-body">
        <span className="list-row-title">{title}</span>
        <span className="list-row-meta"><span>{note}</span></span>
      </span>
      <span aria-hidden className="muted">›</span>
    </Link>
  );
}
