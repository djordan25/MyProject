import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon, EdSwipeCard, type EdIconName } from 'editorial-ui';
import BossRow from '../components/BossRow';
import { CardButton, toneOf } from '../components/Cards';
import ExamRow from '../components/ExamRow';
import { tracks } from '../content';
import type { Card } from '../lib/cards';
import { dueItems, dueTotal, objectionsIn } from '../lib/due';
import { examStatus } from '../lib/exam';
import { nextStep, topicStarted } from '../lib/path';
import { orderedTopics, useAudience } from '../lib/profile';
import { useProgress } from '../lib/progress';
import { begunIn, drawObjections } from '../lib/rounds';

/** What can be practiced by itself, each in the color of the cards it is played on. */
const GAMES: { to: string; icon: EdIconName; title: string; on: Card['kind'] }[] = [
  { to: '/practice', icon: 'MessagesSquare', title: 'Answer objections', on: 'objection' },
  { to: '/play/volley', icon: 'Swords', title: 'Volley', on: 'reply' },
  { to: '/quiz', icon: 'ListChecks', title: 'Mixed quiz', on: 'choice' },
  { to: '/play/sound-or-weak', icon: 'Scale', title: 'Sound or weak?', on: 'judge' },
  { to: '/play/build', icon: 'Puzzle', title: 'Build the argument', on: 'build' },
  { to: '/recall', icon: 'Brain', title: 'From memory', on: 'gap' },
  { to: '/play/timeline', icon: 'ListOrdered', title: 'Timeline', on: 'order' },
  { to: '/play/where', icon: 'MapPin', title: 'Where was it?', on: 'place' },
  { to: '/verses', icon: 'Bookmark', title: 'Memory verses', on: 'recite' },
];

/** The most letters in the objection on the card, where there is one so short: the button under it has to be in view on a small phone. */
const SHORT = 140;

/** More practice, for when today’s cards are done: a round of everything on one big card, then each kind by itself. */
export default function Play() {
  const p = useProgress();
  const lessons = begunIn(orderedTopics(useAudience()), p);
  const due = dueTotal(dueItems(lessons, p));
  const what = due ? `${due} due for review` : !topicStarted(p, lessons[0]) ? 'From your first lesson' : lessons.length === 1 ? 'From the lesson you’ve started' : `From the ${lessons.length} lessons you’ve started`;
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
      <div className="start">
        <EdSwipeCard
          tone={toneOf('objection')} className="on-objection" animateChanges={false} label="A round of everything" eyebrow={<>Ten mixed cards<span className="flesson">{what}</span></>}
          actions={<CardButton asChild><Link to="/round" state={{ opening: objection.id }}>Start a round</Link></CardButton>}
        >
          <p className={`fbubble${objection.objection.length > 90 ? ' long' : ''}`}><span>{objection.objection}</span></p>
        </EdSwipeCard>
      </div>
      <div className="section-head"><h2>One thing at a time</h2></div>
      <div className="tiles">
        {GAMES.map((g) => (
          <Link key={g.to} to={g.to} className="tile">
            <span className={`tile-icon on-${g.on}`} aria-hidden><EdIcon name={g.icon} size="md" /></span>
            {g.title}
          </Link>
        ))}
      </div>
      <p className="focus-line">Every dated event in the lessons is on <Link to="/timeline">the whole timeline</Link>.</p>
      {bosses.length + exams.length > 0 && (
        <>
          <div className="section-head"><h2>Open challenges</h2></div>
          <div className="list">
            {bosses.map((b) => <BossRow key={b.key} step={b} named />)}
            {exams.map((t) => <ExamRow key={t.id} track={t} named />)}
          </div>
        </>
      )}
    </>
  );
}
