import { useLayoutEffect, type RefObject } from 'react';
import { edGlide } from 'editorial-ui';

/** How far down the feed something starts, whatever is moving just now. */
function topIn(feed: Element, part: HTMLElement): number {
  let top = 0;
  for (let el: HTMLElement | null = part; el && el !== feed; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
  return top;
}

/** The room taken at the top of the feed by what lies over its cards. */
const headOf = (feed: Element) => 10 + (parseFloat(getComputedStyle(feed).getPropertyValue('--ed-swipe-header-h')) || 0);

/** The text field being typed in. */
function fieldInUse(): HTMLElement | null {
  const on = document.activeElement;
  return on instanceof HTMLElement && on.matches('input, textarea') ? on : null;
}

const gently = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');

/** Brings the field being typed in up from below the screen, and out from under its card's buttons. */
export function showField(behavior: ScrollBehavior = 'instant'): void {
  const field = fieldInUse();
  const word = field?.parentElement?.querySelector<HTMLElement>('.fnow'); // the field itself is not seen
  if (word) showLine(word, behavior);
  else if (field) showPart(field, behavior);
}

/** Lines kept in view before the one being typed. */
const BEFORE = 2;
/** Holds the line of a word at one height as a passage is typed into, so that the passage moves up a line at a time. */
export function showLine(word: HTMLElement, behavior = gently()): void {
  const card = word.closest<HTMLElement>('.fcard');
  const feed = card?.closest<HTMLElement>('[role=feed]');
  if (!card || !feed) return;
  const first = topIn(feed, card);
  const line = topIn(feed, word) - headOf(feed) - BEFORE * parseFloat(getComputedStyle(word).lineHeight);
  const top = Math.max(first, Math.min(line, first + card.offsetHeight - feed.clientHeight));
  if (Math.abs(top - feed.scrollTop) > 2) feed.scrollTo({ top, behavior });
}

/** Does the same for a part of a card that is being read. One too long for the room there is shows its beginning. */
export function showPart(part: HTMLElement, behavior = gently()): void {
  const card = part.closest<HTMLElement>('.fcard');
  const feed = card?.closest<HTMLElement>('[role=feed]');
  if (!card || !feed) return;
  const foot = card.querySelector<HTMLElement>("[data-ed-glide='actions']");
  const covered = foot && getComputedStyle(foot).position === 'sticky' ? foot.offsetHeight : 0;
  const end = topIn(feed, card) + card.offsetHeight;
  const from = topIn(feed, part);
  const low = Math.min(end, from + part.offsetHeight + 10 + covered) - feed.clientHeight;
  if (part.matches('input, textarea')) {
    if (low > feed.scrollTop) feed.scrollTo({ top: low, behavior });
    return;
  }
  const high = Math.max(topIn(feed, card), from - headOf(feed));
  const top = Math.min(high, Math.max(low, feed.scrollTop));
  if (top !== feed.scrollTop) feed.scrollTo({ top, behavior });
}

/**
 * Keeps full-screen cards above the phone's keyboard. Android makes the app itself shorter for it. On iPhones, and on the
 * website everywhere, it lies over the page, and would cover the answer being typed and the buttons under it.
 */
export function useAboveKeyboard(box: RefObject<HTMLElement | null>, on: boolean): void {
  useLayoutEffect(() => {
    const app = box.current;
    const seen = window.visualViewport;
    if (!on || !app || !seen) return;
    const fit = () => {
      const typing = fieldInUse() !== null && seen.scale < 1.01; // a page zoomed in by hand is left alone
      const open = typing && document.documentElement.clientHeight - seen.height > 120; // less is only the browser's own bars
      const tight = typing && seen.height < 300;
      const height = open ? `${seen.height}px` : '';
      if (app.style.height !== height || app.hasAttribute('data-tight') !== tight) {
        const card = document.elementFromPoint(window.innerWidth / 2, seen.offsetTop + 200)?.closest<HTMLElement>('.fcard');
        if (card) edGlide(card);
        app.toggleAttribute('data-keyboard', open);
        app.toggleAttribute('data-tight', tight);
        app.style.height = height;
        document.body.style.backgroundColor = open && card ? getComputedStyle(card).backgroundColor : ''; // it shows around the keyboard
        if (!open) window.scrollTo(0, 0);
      }
      app.style.top = open ? `${seen.pageTop}px` : ''; // the phone may have moved the page to show the field
      // Once the feed has settled at its new height.
      requestAnimationFrame(() => requestAnimationFrame(() => showField(gently())));
    };
    seen.addEventListener('resize', fit);
    seen.addEventListener('scroll', fit);
    return () => {
      seen.removeEventListener('resize', fit);
      seen.removeEventListener('scroll', fit);
      app.removeAttribute('data-keyboard');
      app.removeAttribute('data-tight');
      app.style.height = app.style.top = document.body.style.backgroundColor = '';
    };
  }, [on]);
}
