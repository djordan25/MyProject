import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { Topic } from '../content';
import { wasRight, type Answer, type Card } from '../lib/cards';
import { answerCard, moveTo, nextFrom, nextLeft, type Round } from '../lib/feedState';
import { buzz } from '../lib/haptics';
import CardView, { type Ground } from './Cards';
import LessonSheet from './LessonSheet';
import { useCards } from './useCards';

/**
 * A round of cards dealt from the path, whether the day's own or one lesson's: answering them, going on to the next,
 * and the lesson behind a card. `change` keeps each new state of the round.
 */
export function useDeal(round: Round, change: (r: Round) => void) {
  const [reading, setReading] = useState<{ topic: Topic; section: number } | null>(null);
  const live = useRef(round);
  const finished = round.at >= round.cards.length;
  const ground: Ground = finished ? 'finish' : round.cards[round.at].kind;
  const stage = useCards(round.at, ground, Object.keys(round.answers).length);

  const update = useCallback((next: Round) => {
    live.current = next;
    change(next);
  }, [change]);
  const go = (i: number) => stage.feed.current?.goTo(i);

  // Rounds started since the page opened. The cards of a round change as missed ones are put back, so they do not tell.
  const [nth, setNth] = useState(0);
  const start = useCallback((next: Round) => {
    update(next);
    setNth((n) => n + 1);
  }, [update]);
  // A new round opens at its first card, and one brought over from another tab at the card it has got to.
  useLayoutEffect(() => {
    if (nth) stage.feed.current?.goTo(live.current.at, { instant: true });
  }, [nth]);

  const answer = (card: Card, a: Answer) => {
    buzz(wasRight(card, a) ? 'success' : a === 'shaky' ? 'tap' : 'miss');
    update(answerCard(live.current, card, a));
  };
  return {
    live, stage, ground, finished, go, start,
    move: (i: number) => i !== live.current.at && update(moveTo(live.current, i)),
    cards: round.cards.map((card, i) => (
      <CardView
        key={`${nth} ${card.key}`} card={card} answer={round.answers[card.key]} front={i === round.at && !reading} onAnswer={(a) => answer(card, a)}
        onNext={() => go(nextFrom(live.current, i))} onSkip={() => go(nextLeft(live.current, i))} onRead={(topic, section) => setReading({ topic, section })}
      />
    )),
    /** The lesson a card belongs to, laid over the cards while it is read. */
    sheet: reading && <LessonSheet {...reading} onClose={() => setReading(null)} />,
  };
}
