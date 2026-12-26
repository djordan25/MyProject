import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon, EdProgressSegmented, EdSwipeCard, EdSwipeFeed, type EdSwipeFeedHandle } from 'editorial-ui';
import { getTopic, topics, type Topic } from '../content';
import { asks, coverOf, wasRight, type FeedAnswer, type FeedCard } from '../lib/feed';
import { answerCard, firstLeft, left, moveTo, newRound, openRound, rightIn, saveRound, type Round } from '../lib/feedState';
import { buzz } from '../lib/haptics';
import { isNative } from '../lib/native';
import { nextUp } from '../lib/nextUp';
import { ideaKey } from '../lib/path';
import type { Audience } from '../lib/profile';
import { currentStreak, localDate, objectionScore, useProgress, xpToday, type Progress } from '../lib/progress';
import { setTone } from '../lib/theme';
import FeedCardView, { FeedButton, isStrong, toneOf } from './FeedCards';
import LessonSheet from './LessonSheet';
import ReminderCard from './ReminderCard';

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;

/**
 * Today's cards, one to a screen: swipe up for the next. A round ends on a finish card, and another starts only when
 * the learner asks for it.
 */
export default function Feed({ audience }: { audience: Audience }) {
  const p = useProgress();
  const [round, setRound] = useState<Round>(() => openRound(audience));
  const [reading, setReading] = useState<{ topic: Topic; section: number } | null>(null);
  const live = useRef(round);
  const box = useRef<HTMLDivElement>(null);
  const feed = useRef<EdSwipeFeedHandle>(null);

  const update = useCallback((next: Round) => {
    live.current = next;
    saveRound(next);
    setRound(next);
  }, []);
  const cardAt = (i: number) => box.current?.querySelectorAll<HTMLElement>('.fcard')[i];
  const go = (i: number) => feed.current?.goTo(i);

  const start = useCallback(() => update(newRound(audience)), [audience, update]);
  // A new round opens at its first card.
  const drawn = useRef(round.cards);
  useLayoutEffect(() => {
    if (drawn.current !== round.cards) feed.current?.goTo(0, { instant: true });
    drawn.current = round.cards;
  }, [round.cards]);

  // A round just drawn is kept at once, so that a reload shows the same cards.
  useEffect(() => saveRound(live.current), []);

  // Left open overnight, the app comes back to the new day's cards.
  useEffect(() => {
    const check = () => document.visibilityState === 'visible' && live.current.day !== localDate(Date.now()) && start();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, [start]);

  const finished = round.at >= round.cards.length;
  const kind = finished ? 'finish' : round.cards[round.at].kind;

  // The card's color runs up behind the status bar, except on older phones whose app is drawn below it.
  useEffect(() => {
    setTone(() => {
      const card = cardAt(live.current.at);
      const below = isNative && !(parseFloat(getComputedStyle(box.current!).getPropertyValue('--ed-swipe-inset-top')) >= 8);
      if (!card || below) return null;
      return { color: getComputedStyle(card).backgroundColor, dark: isStrong(kind) || document.documentElement.dataset.theme === 'dark' };
    });
    return () => setTone(null);
  }, [kind]);

  const answer = (card: FeedCard, a: FeedAnswer) => {
    buzz(wasRight(card, a) ? 'success' : a === 'shaky' ? 'tap' : 'miss');
    update(answerCard(live.current, card, a));
  };
  // Once a card is answered its buttons change, so the keyboard is taken to the one that moves on.
  const answered = Object.keys(round.answers).length;
  const before = useRef(answered);
  useEffect(() => {
    if (answered > before.current) cardAt(live.current.at)?.querySelector<HTMLElement>('[data-next]')?.focus({ preventScroll: true });
    before.current = answered;
  }, [answered]);

  const streak = currentStreak(p);
  const lit = round.cards.flatMap((c, i) => ((asks(c) ? round.answers[c.key] !== undefined : i <= round.at) ? [i] : []));
  const header = (
    <>
      <EdProgressSegmented segments={round.cards.length} filled={lit} ariaLabel="This round" valueText={finished ? 'End of the round' : `Card ${round.at + 1} of ${round.cards.length}`} />
      <Link to="/progress" className="feed-stat">
        <span><EdIcon name="Flame" size="sm" aria-hidden /> {streak ? days(streak) : 'Start a streak'}</span>
        <span><EdIcon name="Star" size="sm" aria-hidden /> {xpToday(p)} points today</span>
      </Link>
    </>
  );
  return (
    <div ref={box} className="feed">
      <EdSwipeFeed
        ref={feed} label="Today’s cards" defaultIndex={round.at} onIndexChange={(i) => i !== live.current.at && update(moveTo(live.current, i))}
        header={header} headerTone={toneOf(kind)} headerClassName={`on-${kind}`} pageKeys inert={reading !== null}
      >
        {round.cards.map((card, i) => (
          <FeedCardView key={card.key} card={card} answer={round.answers[card.key]} onAnswer={(a) => answer(card, a)} onNext={() => go(i + 1)} onRead={(topic, section) => setReading({ topic, section })} />
        ))}
        <Finish key="finish" round={round} p={p} audience={audience} onBack={() => go(firstLeft(round))} onMore={start} />
      </EdSwipeFeed>
      {reading && <LessonSheet {...reading} onClose={() => setReading(null)} />}
    </div>
  );
}

function Finish({ round, p, audience, onBack, onMore }: { round: Round; p: Progress; audience: Audience; onBack: () => void; onMore: () => void }) {
  const skipped = left(round);
  const solid = topics.flatMap((t) => t.objections).filter((o) => objectionScore(p, o.id) === 1).length;
  const streak = currentStreak(p);
  const cleared = round.cleared.map((id) => getTopic(id)?.title).filter(Boolean);
  const next = nextUp(p, audience);
  const topic = next?.kind === 'topic' ? next.topic : null;
  const cover = topic && coverOf(p, topic);
  const actions = (
    <>
      {skipped > 0 && <FeedButton onClick={onBack}>Go back to them</FeedButton>}
      <FeedButton variant={skipped ? 'secondary' : 'ink'} onClick={onMore}>Keep going</FeedButton>
      <FeedButton variant="secondary" asChild><Link to="/path">See your path</Link></FeedButton>
    </>
  );
  return (
    <EdSwipeCard tone={toneOf('finish')} className="fcard on-finish" label="End of the round" actions={actions}>
      <h2>{skipped ? `${skipped} card${skipped === 1 ? '' : 's'} left` : 'Done for today'}</h2>
      <p className="flead">{skipped ? 'You swiped past some. Go back to them, or carry on.' : 'That’s enough to keep it fresh. Come back tomorrow, or keep going if you’re enjoying it.'}</p>
      <div className="ftally">
        <div><b>{rightIn(round)}</b><span>right or solid</span></div>
        <div><b>{solid}</b><span>objections solid so far</span></div>
        <div><b>{streak}</b><span>day{streak === 1 ? '' : 's'} in a row</span></div>
      </div>
      {cleared.length > 0 && <p className="fnews"><EdIcon name="CircleCheck" size="sm" aria-hidden /> Lesson cleared: {cleared.join(', ')}</p>}
      {topic && cover && (
        <p>
          {cleared.length > 0 ? 'Next lesson' : 'Your lesson'}: <Link to={`/topic/${topic.id}`}>{topic.title}</Link>
          {!cleared.length && <> · {cover.ideas ? topic.lesson.length : topic.lesson.filter((_, i) => p.ideas[ideaKey(topic.id, i)]).length} of {topic.lesson.length} parts read, {topic.objections.filter((o) => p.drills[o.id]).length} of {topic.objections.length} objections answered</>}
        </p>
      )}
      <ReminderCard offer />
    </EdSwipeCard>
  );
}
