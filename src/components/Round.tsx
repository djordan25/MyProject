import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { useNavigate, useNavigationType } from 'react-router-dom';
import { EdIcon, EdIconButton, EdProgressMeter, EdProgressSegmented, EdSwipeCard, EdSwipeFeed, type EdIconName } from 'editorial-ui';
import { getTopic, type Topic } from '../content';
import { asks, isReturn, nextOpen, record, returned, rootOf, wasRight, type Answer, type Card, type CardOf } from '../lib/cards';
import { buzz } from '../lib/haptics';
import { hasPageBefore } from '../lib/history';
import { useKept } from '../lib/kept';
import { usePlaying, useWholeScreen } from '../lib/playing';
import { settle } from '../lib/feedState';
import { currentProgress } from '../lib/progress';
import { quiet } from '../lib/speech';
import { growFromTap } from '../lib/taps';
import { sealedIn } from '../lib/trackProgress';
import CardView, { CardButton, EndCard, toneOf, type EndCardProps, type Ground } from './Cards';
import ObjectionSheet from './ObjectionSheet';
import Sheet from './Sheet';
import { useCards } from './useCards';

/** Goes back to the page a round was opened from, or to `parent` when it was opened directly. */
export function useLeave(parent: string): () => void {
  const navigate = useNavigate();
  return () => void (hasPageBefore() ? navigate(-1) : navigate(parent, { replace: true }));
}

/** Cards drawn when a round starts, and again when the learner asks for another or changes what it draws `on`. */
export function useDraw<T>(make: () => T, on = ''): [T, () => void] {
  const [last, setLast] = useKept('drawn', () => ({ on, drawn: make() }));
  let now = last;
  if (last.on !== on) {
    now = { on, drawn: make() };
    setLast(now);
  }
  return [now.drawn, () => setLast({ on, drawn: make() })];
}

/** Past this many cards, a bar shows the way through a round better than a segment for each. */
const SEGMENTS = 30;

interface ScreenProps {
  /** Names the round. */
  label: string;
  stage: ReturnType<typeof useCards>;
  ground: Ground;
  /** Cards in the round, and how many are behind the learner. */
  total: number;
  done: number;
  leave: () => void;
  /** What the game keeps count of, at the right of the bar. */
  status?: ReactNode;
  /** A line of its own under the bar. */
  under?: ReactNode;
  onOptions?: () => void;
  /** The card shown first. */
  from?: number;
  onAt?: (i: number) => void;
  /** Laid over the cards. */
  sheet?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** The whole-screen frame around a round's cards: the way out, how far along it is, and its options. */
export function RoundScreen({ label, stage, ground, total, done, leave, status, under, onOptions, from, onAt, sheet, className = '', children }: ScreenProps) {
  const returned = useNavigationType() === 'POP';
  const switched = usePlaying(); // from a round that already has the screen
  useWholeScreen();
  useLayoutEffect(() => (returned || switched ? undefined : growFromTap(stage.box.current!)), []);
  const place = { ariaLabel: label, valueText: `${done} of ${total}` };
  const header = (
    <>
      <div className="rhead">
        <EdIconButton aria-label="Close" size="lg" icon={<EdIcon name="X" size="lg" />} onClick={leave} />
        <div className="rbar">
          {total > SEGMENTS ? <EdProgressMeter percent={(100 * done) / total} {...place} /> : total > 0 && <EdProgressSegmented segments={total} filled={done} {...place} />}
        </div>
        {status && <span className="rstatus">{status}</span>}
        {onOptions && <EdIconButton aria-label="Options" size="lg" icon={<EdIcon name="SlidersHorizontal" size="lg" />} onClick={onOptions} />}
      </div>
      {under}
    </>
  );
  return (
    <div ref={stage.box} className={`feed round ${stage.still ? 'still ' : ''}${className}`}>
      <EdSwipeFeed ref={stage.feed} label={label} defaultIndex={from} onIndexChange={onAt} header={header} headerTone={toneOf(ground)} headerClassName={`on-${ground}`} pageKeys inert={Boolean(sheet)}>
        {children}
      </EdSwipeFeed>
      {sheet}
    </div>
  );
}

/** One answer in a round. */
export interface Turn {
  card: Card;
  answer: Answer;
  right: boolean;
  /** The share of the clock that was left, or 0 when there is none. */
  left: number;
}

export interface Result {
  turns: Turn[];
  right: number;
  total: number;
  /** Lessons that earned their seal during the round. */
  sealed: Topic[];
  leave: () => void;
}

/** A round under way. */
interface Play {
  cards: Card[];
  /** The same, with those that were missed coming back. */
  dealt: Card[];
  /** Rounds started before it on this page. */
  nth: number;
  turns: Turn[];
  /** The card in view. */
  at: number;
  /** Lessons that had their seal when it started. */
  had: Topic[];
}
const newPlay = (cards: Card[], nth = 0): Play => ({ cards, dealt: cards, nth, turns: [], at: 0, had: sealedIn(currentProgress()) });

/** Cards between a miss and the same card again. */
const AGAIN_AFTER = 2;

interface RoundProps {
  label: string;
  /** Where closing leads when the round was opened directly. */
  parent: string;
  /** Fixed while a round runs. A new list starts a new round. */
  cards: Card[];
  /** Said on a card of its own before the first question. */
  intro?: { icon: EdIconName; title: string; line: ReactNode };
  /** Lets cards be passed by. Otherwise each has to be answered before the next one comes. */
  skippable?: boolean;
  /** Says which lesson each card comes from. */
  named?: boolean;
  /** Offers typing, ticking off key points and a fourth rating on the cards the learner rates. */
  practice?: boolean;
  /** Asks again for what was missed, a few cards on, until it is right. What counts at the end is the first try. */
  repeat?: boolean;
  /** Seconds to answer each card in. */
  seconds?: number;
  /** Ends the round before its last card. */
  over?: (turns: Turn[]) => boolean;
  status?: (turns: Turn[]) => ReactNode;
  options?: ReactNode;
  /** Said instead when there are no cards. */
  empty?: Pick<EndCardProps, 'title' | 'line'>;
  /** Called once, as the last card is answered, so that a round left before its end card still counts. */
  onDone?: (r: Result) => void;
  end: (r: Result) => ReactNode;
}

/** Any quiz, game, review or challenge: cards one to a screen, then a card that says how it went. */
export default function Round({ label, parent, cards, intro, skippable = false, named, practice = false, repeat = false, seconds = 0, over = () => false, status, options, empty, onDone, end }: RoundProps) {
  const leave = useLeave(parent);
  const [last, setPlay] = useKept('play', () => newPlay(cards));
  const play = last.cards === cards ? last : newPlay(cards, last.nth + 1);
  if (play !== last) setPlay(play);
  const { nth, turns, at, dealt } = play;
  const [sheet, setSheet] = useState<'options' | CardOf<'objection'> | null>(null);
  const live = useRef(turns);
  live.current = turns;
  const clock = useRef(0);

  const answers = new Map(turns.map((t) => [t.card.key, t.answer]));
  const isOver = (ts: Turn[], of = dealt) => ts.length === of.length || over(ts);
  const finished = isOver(turns);
  const open = dealt.find((c) => !answers.has(c.key));
  const shown = finished ? dealt.filter((c) => answers.has(c.key)) : skippable ? dealt : dealt.slice(0, dealt.indexOf(open!) + 1);
  const lead = intro && cards.length ? 1 : 0;
  const card: Card | undefined = shown[at - lead];
  const ground: Ground = card?.kind ?? (at < lead ? 'step' : 'finish');
  const stage = useCards(at, ground, turns.length);
  const go = (i: number) => stage.feed.current?.goTo(i);

  // A new round opens at its first card. Behind the options sheet the keyboard stays where it is.
  const showing = useRef(cards);
  useLayoutEffect(() => {
    if (showing.current !== cards) stage.feed.current?.goTo(0, { instant: true, focus: sheet === null });
    showing.current = cards;
  }, [cards]);

  // From a card just dealt with to the next one still to do, over any answered before it. From one looked back at, to the one after it.
  const onward = (i: number) => nextOpen(shown.map((c) => answers.has(c.key)), i);
  const after = (c: Card, i: number) => (turns.at(-1)?.card.key === c.key ? onward(i) : i + 1);

  const result = (ts: Turn[]): Result => ({
    turns: ts, right: ts.filter((t) => t.right && !isReturn(t.card)).length, total: cards.length, sealed: sealedIn(currentProgress()).filter((t) => !play.had.includes(t)), leave,
  });
  const answer = (c: Card, a: Answer) => {
    if (live.current.some((t) => t.card.key === c.key)) return;
    const right = wasRight(c, a);
    buzz(right ? 'success' : a === 'shaky' ? 'tap' : 'miss');
    record(c, a);
    if ('topicId' in c && c.topicId) settle(c.topicId);
    const next = [...live.current, { card: c, answer: a, right, left: seconds ? clock.current : 0 }];
    live.current = next;
    const place = dealt.indexOf(c) + 1 + AGAIN_AFTER;
    const then = repeat && !right ? [...dealt.slice(0, place), returned(c), ...dealt.slice(place)] : dealt;
    setPlay((p) => ({ ...p, turns: next, dealt: then }));
    if (isOver(next, then)) onDone?.(result(next));
  };

  const overlay = () => {
    if (!sheet) return null;
    const close = () => setSheet(null);
    if (sheet === 'options') return <Sheet low label="Options" title={label} onClose={close}>{options}</Sheet>;
    const topic = getTopic(sheet.topicId);
    const objection = topic?.objections.find((o) => o.id === rootOf(sheet.id));
    return topic && objection && <ObjectionSheet objection={objection} topic={topic} onClose={close} />;
  };
  const ending = () => {
    if (finished && cards.length) return end(result(turns));
    if (!cards.length) {
      const actions = (
        <>
          {options && <CardButton onClick={() => setSheet('options')}>Change the options</CardButton>}
          <CardButton variant={options ? 'secondary' : 'ink'} onClick={leave}>Done</CardButton>
        </>
      );
      return <EndCard finale={false} title={empty?.title ?? 'Nothing here yet'} line={empty?.line} actions={actions} />;
    }
    const skipped = dealt.length - turns.length;
    return (
      <EndCard
        finale={false} title={`${skipped} card${skipped === 1 ? '' : 's'} left`} line="You swiped past some. Go back to them, or stop here."
        actions={<><CardButton onClick={() => go(lead + dealt.indexOf(open!))}>Go back to them</CardButton><CardButton variant="secondary" onClick={leave}>Done</CardButton></>}
      />
    );
  };
  return (
    <RoundScreen
      label={label} stage={stage} ground={ground} total={cards.length} done={repeat ? turns.filter((t) => t.right).length : turns.length} leave={leave} from={at} onAt={(i) => { quiet(); setPlay((p) => ({ ...p, at: i })); }}
      status={status?.(turns)} onOptions={options ? () => setSheet('options') : undefined} sheet={overlay()}
      under={seconds > 0 && open && !finished && at >= lead && <Clock key={`${seconds} ${open.key}`} seconds={seconds} running={card === open && !sheet} left={clock} onOut={() => answer(open, -1)} />}
    >
      {lead > 0 && (
        <EdSwipeCard key="intro" tone="brand" className="fcard on-step" label={intro!.title} actions={<CardButton onClick={() => go(1)}>Start</CardButton>}>
          <EdIcon name={intro!.icon} size="xl" aria-hidden />
          <h2>{intro!.title}</h2>
          <p className="flead">{intro!.line}</p>
        </EdSwipeCard>
      )}
      {shown.map((c, i) => (
        <CardView
          key={`${nth} ${c.key}`} card={c} answer={answers.get(c.key)} front={c === card && !sheet} named={named} repeats={repeat} onMore={practice ? setSheet : undefined}
          onAnswer={(a) => asks(c) && answer(c, a)} onNext={() => go(lead + after(c, i))} onSkip={skippable ? () => go(lead + onward(i)) : undefined}
        />
      ))}
      {(finished || skippable) && <Last key="end">{ending()}</Last>}
    </RoundScreen>
  );
}

/** Gives the feed one keyed child, whichever card a round ends on. */
const Last = ({ children }: { children: ReactNode }) => children;

/** Counts a turn down while its card is in view. It waits while the app is out of sight, so a phone call costs nothing. */
function Clock({ seconds, running, left, onOut }: { seconds: number; running: boolean; left: RefObject<number>; onOut: () => void }) {
  const [now, setNow] = useState(seconds);
  const spent = useRef(0);
  const out = useRef(onOut);
  out.current = onOut;
  useEffect(() => {
    left.current = 1;
  }, [left]);
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const tick = () => {
      const t = performance.now();
      if (document.visibilityState === 'visible') spent.current += t - last;
      last = t;
      left.current = Math.max(0, 1 - spent.current / 1000 / seconds);
      setNow(Math.ceil(left.current * seconds));
      if (left.current > 0) return;
      clearInterval(timer);
      out.current();
    };
    const timer = setInterval(tick, 200);
    const back = () => {
      last = performance.now();
    };
    document.addEventListener('visibilitychange', back);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', back);
    };
  }, [running, seconds, left]);
  return (
    <div className={`rclock${!running ? ' off' : now <= 5 ? ' low' : ''}`} role="timer" aria-label={`${now} seconds left`}>
      <i style={{ width: `${(100 * now) / seconds}%` }} />
      <span aria-hidden>{now}</span>
    </div>
  );
}

/** What a round's last card offers: whatever comes `next`, another round, and the way out, which leads once there is nothing left to win. */
export function EndActions({ next, again, won = false, leave }: { next?: ReactNode; again?: () => void; won?: boolean; leave: () => void }) {
  const doneFirst = !next && (won || !again);
  const more = again && <CardButton variant={next || doneFirst ? 'secondary' : 'ink'} onClick={again}>Another round</CardButton>;
  const done = <CardButton variant={doneFirst ? 'ink' : 'secondary'} onClick={leave}>Done</CardButton>;
  return <>{next}{doneFirst ? <>{done}{more}</> : <>{more}{done}</>}</>;
}
