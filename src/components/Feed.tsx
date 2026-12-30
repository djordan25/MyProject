import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon, EdProgressSegmented, EdSwipeFeed } from 'editorial-ui';
import { getTopic, topics } from '../content';
import { beyondToday } from '../lib/beyond';
import { minutesFor, planFor, REVIEWS } from '../lib/feed';
import { ahead, behind, firstLeft, left, newRound, onOtherTab, openRound, rightIn, savedRound, saveRound, type Round } from '../lib/feedState';
import { nextUp } from '../lib/nextUp';
import type { Audience } from '../lib/profile';
import { currentStreak, localDate, objectionScore, useProgress, type Progress } from '../lib/progress';
import { sealedIn } from '../lib/trackProgress';
import { CardButton, EndCard, toneOf } from './Cards';
import LessonMeter from './LessonMeter';
import ReminderCard from './ReminderCard';
import SupportAsk from './SupportAsk';
import { useDeal } from './useDeal';

const count = (n: number, what: string) => `${n} ${what}${n === 1 ? '' : 's'}`;
const DAY = 24 * 60 * 60 * 1000;

/**
 * Today's cards, one to a screen: swipe up for the next. A round ends on a finish card, and another starts only when
 * the learner asks for it.
 */
export default function Feed({ audience }: { audience: Audience }) {
  const p = useProgress();
  const [round, setRound] = useState<Round>(() => openRound(audience));
  const keep = useCallback((next: Round) => {
    saveRound(next);
    setRound(next);
  }, []);
  const { live, stage, ground, finished, go, start, move, cards, sheet } = useDeal(round, keep);
  const again = useCallback((extra = false) => start({ ...newRound(audience), extra }), [audience, start]);

  // A round just drawn is kept at once, so that a reload shows the same cards.
  useEffect(() => saveRound(live.current), []);

  // Left open overnight, the app comes back to the new day's cards.
  useEffect(() => {
    const check = () => document.visibilityState === 'visible' && live.current.day !== localDate(Date.now()) && again();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, [again]);

  // Swiped through in another tab, the round goes on from there in this one.
  useEffect(() => onOtherTab(() => {
    const theirs = savedRound(audience);
    if (theirs) start(theirs);
  }), [audience, start]);

  const streak = currentStreak(p);
  const toDo = ahead(round);
  const header = (
    <>
      <EdProgressSegmented segments={round.cards.length} filled={behind(round)} ariaLabel="This round" valueText={finished ? 'End of the round' : `Card ${round.at + 1} of ${round.cards.length}`} />
      <Link to="/progress" className="feed-stat">
        <span><EdIcon name="Flame" size="sm" aria-hidden /> {streak ? count(streak, 'day') : 'Day 1'}</span>
        <span>{round.extra ? 'Extra practice' : toDo.length ? `About ${minutesFor(toDo)} min left today` : <><EdIcon name="CircleCheck" size="sm" aria-hidden /> Done for today</>}</span>
      </Link>
    </>
  );
  return (
    <div ref={stage.box} className={`feed${stage.still ? ' still' : ''}`}>
      <EdSwipeFeed
        ref={stage.feed} label="Today’s cards" defaultIndex={round.at} onIndexChange={move}
        header={header} headerTone={toneOf(ground)} headerClassName={`on-${ground}`} pageKeys inert={sheet !== null}
      >
        {cards}
        <Finish key="finish" seen={finished} round={round} p={p} audience={audience} onBack={() => go(firstLeft(round))} onMore={() => again(true)} />
      </EdSwipeFeed>
      {sheet}
    </div>
  );
}

function Finish({ seen, round, p, audience, onBack, onMore }: { seen: boolean; round: Round; p: Progress; audience: Audience; onBack: () => void; onMore: () => void }) {
  const skipped = left(round);
  const solid = topics.flatMap((t) => t.objections).filter((o) => objectionScore(p, o.id) === 1).length;
  const streak = currentStreak(p);
  const cleared = round.cleared.map((id) => getTopic(id)?.title).filter(Boolean);
  const sealed = round.had ? sealedIn(p).filter((t) => !round.had!.includes(t.id)) : [];
  // What tomorrow holds, worked out once this card is the one on screen.
  const tomorrow = useMemo(() => (seen && !skipped ? planFor(p, audience, Date.now() + DAY) : null), [seen, skipped, p, audience]);
  const next = nextUp(p, audience);
  const actions = (
    <>
      {skipped > 0 && <CardButton onClick={onBack}>Go back to them</CardButton>}
      {!skipped && <CardButton asChild><Link to="/path">See your path</Link></CardButton>}
      <CardButton variant="secondary" onClick={onMore}>{skipped ? 'Start a new round' : 'Practice a little extra'}</CardButton>
    </>
  );
  return (
    <EndCard
      title={skipped ? `${count(skipped, 'card')} left` : round.extra ? 'Extra round done' : 'Done for today'}
      line={skipped ? 'You swiped past some. Go back to them to finish today’s practice.' : `That is all of today’s practice. ${beyondToday()}`}
      tally={[[rightIn(round), 'right or solid'], [solid, 'objections solid so far'], [streak, `day${streak === 1 ? '' : 's'} in a row`]]}
      actions={actions} sealed={sealed} finale={skipped ? false : undefined}
    >
      {cleared.length > 0 && <p className="fnews"><EdIcon name="CircleCheck" size="sm" aria-hidden /> Lesson cleared: {cleared.join(', ')}</p>}
      {tomorrow && (
        <p className="ftomorrow">
          <strong>Tomorrow, about {count(tomorrow.minutes, 'minute')}</strong>
          {tomorrow.reviews > 0 && <>{count(tomorrow.reviews, 'card')} {tomorrow.reviews > REVIEWS.few ? 'to keep what you have learned' : 'to review'}{tomorrow.fresh ? ', then ' : '.'}</>}
          {tomorrow.fresh && (next?.kind === 'topic' ? <>{tomorrow.reviews ? 'more' : 'More'} of <Link to={`/topic/${next.topic.id}`}>your lesson</Link>.</> : `${tomorrow.reviews ? 'something' : 'Something'} new.`)}
        </p>
      )}
      {!skipped && next?.kind === 'topic' && (
        <div className="fpath">
          <strong>Your path: {next.topic.title}</strong>
          <LessonMeter topic={next.topic} />
        </div>
      )}
      <ReminderCard offer />
      <SupportAsk seen={seen} days={p.days.length} />
    </EndCard>
  );
}
