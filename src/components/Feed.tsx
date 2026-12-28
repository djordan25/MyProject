import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon, EdProgressSegmented, EdSwipeFeed } from 'editorial-ui';
import { getTopic, topics, type Topic } from '../content';
import { asks, wasRight, type Answer, type Card } from '../lib/cards';
import { minutesFor, planFor } from '../lib/feed';
import { ahead, answerCard, firstLeft, left, moveTo, newRound, nextFrom, nextLeft, onOtherTab, openRound, rightIn, savedRound, saveRound, type Round } from '../lib/feedState';
import { buzz } from '../lib/haptics';
import { nextUp } from '../lib/nextUp';
import type { Audience } from '../lib/profile';
import { currentStreak, localDate, objectionScore, useProgress, type Progress } from '../lib/progress';
import { sealedIn } from '../lib/trackProgress';
import CardView, { CardButton, EndCard, toneOf } from './Cards';
import LessonSheet from './LessonSheet';
import ReminderCard from './ReminderCard';
import SupportAsk from './SupportAsk';
import { useCards } from './useCards';

const count = (n: number, what: string) => `${n} ${what}${n === 1 ? '' : 's'}`;
const DAY = 24 * 60 * 60 * 1000;

/**
 * Today's cards, one to a screen: swipe up for the next. A round ends on a finish card, and another starts only when
 * the learner asks for it.
 */
export default function Feed({ audience }: { audience: Audience }) {
  const p = useProgress();
  const [round, setRound] = useState<Round>(() => openRound(audience));
  const [reading, setReading] = useState<{ topic: Topic; section: number } | null>(null);
  const live = useRef(round);
  const finished = round.at >= round.cards.length;
  const kind = finished ? 'finish' : round.cards[round.at].kind;
  const { box, feed, still } = useCards(round.at, kind, Object.keys(round.answers).length);

  const update = useCallback((next: Round) => {
    live.current = next;
    saveRound(next);
    setRound(next);
  }, []);
  const go = (i: number) => feed.current?.goTo(i);

  // Rounds started since the page opened. The cards of a round change as missed ones are put back, so they do not tell.
  const [nth, setNth] = useState(0);
  const start = useCallback((extra = false) => {
    update({ ...newRound(audience), extra });
    setNth((n) => n + 1);
  }, [audience, update]);
  // A new round opens at its first card, and one brought over from another tab at the card it has got to.
  useLayoutEffect(() => {
    if (nth) feed.current?.goTo(live.current.at, { instant: true });
  }, [nth]);

  // A round just drawn is kept at once, so that a reload shows the same cards.
  useEffect(() => saveRound(live.current), []);

  // Left open overnight, the app comes back to the new day's cards.
  useEffect(() => {
    const check = () => document.visibilityState === 'visible' && live.current.day !== localDate(Date.now()) && start();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, [start]);

  // Swiped through in another tab, the round goes on from there in this one.
  useEffect(() => onOtherTab(() => {
    const theirs = savedRound(audience);
    if (!theirs) return;
    live.current = theirs;
    setRound(theirs);
    setNth((n) => n + 1);
  }), [audience]);

  const answer = (card: Card, a: Answer) => {
    buzz(wasRight(card, a) ? 'success' : a === 'shaky' ? 'tap' : 'miss');
    update(answerCard(live.current, card, a));
  };

  const streak = currentStreak(p);
  const toDo = ahead(round);
  const lit = round.cards.flatMap((c, i) => ((asks(c) ? round.answers[c.key] !== undefined : i <= round.at) ? [i] : []));
  const header = (
    <>
      <EdProgressSegmented segments={round.cards.length} filled={lit} ariaLabel="This round" valueText={finished ? 'End of the round' : `Card ${round.at + 1} of ${round.cards.length}`} />
      <Link to="/progress" className="feed-stat">
        <span><EdIcon name="Flame" size="sm" aria-hidden /> {streak ? count(streak, 'day') : 'Day 1'}</span>
        <span>{round.extra ? 'Extra practice' : toDo.length ? `About ${minutesFor(toDo)} min left today` : <><EdIcon name="CircleCheck" size="sm" aria-hidden /> Done for today</>}</span>
      </Link>
    </>
  );
  return (
    <div ref={box} className={`feed${still ? ' still' : ''}`}>
      <EdSwipeFeed
        ref={feed} label="Today’s cards" defaultIndex={round.at} onIndexChange={(i) => i !== live.current.at && update(moveTo(live.current, i))}
        header={header} headerTone={toneOf(kind)} headerClassName={`on-${kind}`} pageKeys inert={reading !== null}
      >
        {round.cards.map((card, i) => (
          <CardView key={`${nth} ${card.key}`} card={card} answer={round.answers[card.key]} front={i === round.at && !reading} onAnswer={(a) => answer(card, a)} onNext={() => go(nextFrom(live.current, i))} onSkip={() => go(nextLeft(live.current, i))} onRead={(topic, section) => setReading({ topic, section })} />
        ))}
        <Finish key="finish" seen={finished} round={round} p={p} audience={audience} onBack={() => go(firstLeft(round))} onMore={() => start(true)} />
      </EdSwipeFeed>
      {reading && <LessonSheet {...reading} onClose={() => setReading(null)} />}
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
      line={skipped ? 'You swiped past some. Go back to them to finish today’s practice.' : 'That is all of today’s practice. There is nothing more you need to do.'}
      tally={[[rightIn(round), 'right or solid'], [solid, 'objections solid so far'], [streak, `day${streak === 1 ? '' : 's'} in a row`]]}
      actions={actions} sealed={sealed} finale={skipped ? false : undefined}
    >
      {cleared.length > 0 && <p className="fnews"><EdIcon name="CircleCheck" size="sm" aria-hidden /> Lesson cleared: {cleared.join(', ')}</p>}
      {tomorrow && (
        <p className="ftomorrow">
          <strong>Tomorrow, about {count(tomorrow.minutes, 'minute')}</strong>
          {tomorrow.reviews > 0 && <>{count(tomorrow.reviews, 'card')} to review{tomorrow.fresh ? ', then ' : '.'}</>}
          {tomorrow.fresh && (next?.kind === 'topic' ? <>{tomorrow.reviews ? 'more' : 'More'} of <Link to={`/topic/${next.topic.id}`}>{next.topic.title}</Link>.</> : `${tomorrow.reviews ? 'something' : 'Something'} new.`)}
        </p>
      )}
      <ReminderCard offer />
      <SupportAsk seen={seen} days={p.days.length} />
    </EndCard>
  );
}
