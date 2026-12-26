import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon } from 'editorial-ui';
import { getTopic, topics, type Topic } from '../content';
import { asks, coverOf, wasRight, type FeedAnswer, type FeedCard } from '../lib/feed';
import { answerCard, firstLeft, left, moveTo, newRound, openRound, rightIn, saveRound, type Round } from '../lib/feedState';
import { glide } from '../lib/glide';
import { buzz } from '../lib/haptics';
import { isNative } from '../lib/native';
import { nextUp } from '../lib/nextUp';
import { ideaKey } from '../lib/path';
import type { Audience } from '../lib/profile';
import { currentStreak, localDate, objectionScore, useProgress, xpToday, type Progress } from '../lib/progress';
import { setTone } from '../lib/theme';
import CardBody, { kindOf } from './FeedCards';
import LessonSheet from './LessonSheet';
import ReminderCard from './ReminderCard';

/** Cards whose ground is dark in both themes, so that text over them is always light. */
const DARK = new Set(['objection', 'idea', 'read', 'judge', 'step', 'finish']);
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
  const head = useRef<HTMLElement>(null);

  const update = useCallback((next: Round) => {
    live.current = next;
    saveRound(next);
    setRound(next);
  }, []);
  const cardAt = (i: number) => box.current?.children[i] as HTMLElement | undefined;

  const go = useCallback((i: number) => {
    const el = cardAt(i);
    if (!el) return;
    box.current!.scrollTo({ top: el.offsetTop, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.focus({ preventScroll: true });
  }, []);

  /** The card across the middle of the screen. */
  const settle = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const middle = el.scrollTop + el.clientHeight / 2;
    const i = Array.from(el.children).findIndex((c) => (c as HTMLElement).offsetTop + (c as HTMLElement).offsetHeight > middle);
    if (i >= 0 && i !== live.current.at) update(moveTo(live.current, i));
  }, [update]);

  // Back to where the learner was, in this round or at the top of a new one.
  const started = round.cards[0]?.key + round.day;
  useLayoutEffect(() => {
    const el = cardAt(live.current.at);
    if (el) box.current!.scrollTop = el.offsetTop;
  }, [started]);

  const start = useCallback(() => {
    update(newRound(audience));
    if (box.current) box.current.scrollTop = 0;
  }, [audience, update]);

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
      const below = isNative && head.current !== null && parseFloat(getComputedStyle(head.current).paddingTop) < 20;
      if (!card || below) return null;
      return { color: getComputedStyle(card).backgroundColor, dark: DARK.has(kind) || document.documentElement.dataset.theme === 'dark' };
    });
    return () => setTone(null);
  }, [kind]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const by = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      if (!by || e.altKey || e.metaKey || e.ctrlKey || document.querySelector('[role=dialog]') || (e.target as HTMLElement).closest('input, select, textarea')) return;
      e.preventDefault();
      go(live.current.at + by);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go]);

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
  return (
    <div className="feed">
      <header ref={head} className={`feed-head on-${kind}`}>
        <div className="feed-segs" role="img" aria-label={finished ? 'End of the round' : `Card ${round.at + 1} of ${round.cards.length}`}>
          {round.cards.map((c, i) => <i key={c.key} className={(asks(c) ? round.answers[c.key] !== undefined : i <= round.at) ? 'on' : undefined} />)}
        </div>
        <Link to="/progress" className="feed-stat">
          <span><EdIcon name="Flame" size="sm" aria-hidden /> {streak ? days(streak) : 'Start a streak'}</span>
          <span><EdIcon name="Star" size="sm" aria-hidden /> {xpToday(p)} points today</span>
        </Link>
      </header>
      <div ref={box} className="feed-cards" onScroll={settle} inert={reading !== null}>
        {round.cards.map((card, i) => (
          <section key={card.key} className={`fcard on-${card.kind}`} aria-label={`${kindOf(card)}, card ${i + 1} of ${round.cards.length}`} tabIndex={-1} onClickCapture={(e) => glide(e.currentTarget)}>
            <p className="fkind">{kindOf(card)}</p>
            <CardBody card={card} answer={round.answers[card.key]} onAnswer={(a) => answer(card, a)} onNext={() => go(i + 1)} onRead={(topic, section) => setReading({ topic, section })} />
          </section>
        ))}
        <Finish round={round} p={p} audience={audience} onBack={() => go(firstLeft(round))} onMore={start} />
      </div>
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
  return (
    <section className="fcard on-finish" aria-label="End of the round" tabIndex={-1}>
      <div className="fmid">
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
      </div>
      <div className="ffoot">
        {skipped > 0 && <button type="button" className="fbtn" onClick={onBack}>Go back to them</button>}
        <button type="button" className={`fbtn${skipped ? ' line' : ''}`} onClick={onMore}>Keep going</button>
        <Link className="fbtn line" to="/path">See your path</Link>
      </div>
    </section>
  );
}
