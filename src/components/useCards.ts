import { useEffect, useRef, useState } from 'react';
import type { EdSwipeFeedHandle } from 'editorial-ui';
import { buzz } from '../lib/haptics';
import { isNative } from '../lib/native';
import { colorTop, type Tone } from '../lib/theme';
import { isStrong, type Ground } from './Cards';

/**
 * What a card that reaches the top of the screen gives the status bar. Nothing on older phones, whose app is drawn below
 * that bar, nor once the cards have gone: a page on its way out can still be asked.
 */
export function topTone(box: HTMLElement | null, card: HTMLElement | null | undefined, strong: boolean): Tone | null {
  if (!box || !card) return null;
  if (isNative && !(parseFloat(getComputedStyle(box).getPropertyValue('--ed-swipe-inset-top')) >= 8)) return null;
  return { color: getComputedStyle(card).backgroundColor, dark: strong || document.documentElement.dataset.theme === 'dark' };
}

/**
 * What the feed and a round share: a way to the cards on the page, the top of the screen painted like the card in view,
 * a light touch as each card settles into place, and the keyboard taken to the button that moves on once a card has been answered.
 */
export function useCards(at: number, ground: Ground, answered: number) {
  const box = useRef<HTMLDivElement>(null);
  const feed = useRef<EdSwipeFeedHandle>(null);
  const here = useRef(at);
  here.current = at;
  const cardAt = (i = here.current) => box.current?.querySelectorAll<HTMLElement>('.fcard')[i];

  // The card's color runs up behind the status bar.
  useEffect(() => colorTop(() => topTone(box.current, cardAt(), isStrong(ground))), [ground]);

  const felt = useRef(at);
  useEffect(() => {
    if (at !== felt.current) buzz('card');
    felt.current = at;
  }, [at]);

  const before = useRef(answered);
  useEffect(() => {
    // An exam shows no button to move on: its next card has already come.
    if (answered > before.current) (cardAt()?.querySelector<HTMLElement>('[data-next]') ?? cardAt())?.focus({ preventScroll: true });
    before.current = answered;
  }, [answered]);

  // Opened on its last card, which was finished some time ago, it does not celebrate again.
  const [still, setStill] = useState(ground === 'finish');
  if (still && ground !== 'finish') setStill(false);

  return { box, feed, cardAt, still };
}
