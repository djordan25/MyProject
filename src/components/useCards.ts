import { useEffect, useRef } from 'react';
import type { EdSwipeFeedHandle } from 'editorial-ui';
import { isNative } from '../lib/native';
import { setTone } from '../lib/theme';
import { isStrong, type Ground } from './Cards';

/**
 * What the feed and a round share: a way to the cards on the page, the top of the screen painted like the card in view,
 * and the keyboard taken to the button that moves on once a card has been answered.
 */
export function useCards(at: number, ground: Ground, answered: number) {
  const box = useRef<HTMLDivElement>(null);
  const feed = useRef<EdSwipeFeedHandle>(null);
  const here = useRef(at);
  here.current = at;
  const cardAt = (i = here.current) => box.current?.querySelectorAll<HTMLElement>('.fcard')[i];

  // The card's color runs up behind the status bar, except on older phones whose app is drawn below it.
  useEffect(() => {
    setTone(() => {
      const card = cardAt();
      const below = isNative && !(parseFloat(getComputedStyle(box.current!).getPropertyValue('--ed-swipe-inset-top')) >= 8);
      if (!card || below) return null;
      return { color: getComputedStyle(card).backgroundColor, dark: isStrong(ground) || document.documentElement.dataset.theme === 'dark' };
    });
    return () => setTone(null);
  }, [ground]);

  const before = useRef(answered);
  useEffect(() => {
    // An exam shows no button to move on: its next card has already come.
    if (answered > before.current) (cardAt()?.querySelector<HTMLElement>('[data-next]') ?? cardAt())?.focus({ preventScroll: true });
    before.current = answered;
  }, [answered]);

  return { box, feed, cardAt };
}
