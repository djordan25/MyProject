/** Two taps closer than this, in milliseconds and pixels, are a double tap. */
const SOON = 400;
const NEAR = 24;

/** What a tap presses. One on a label presses what it names, and arrives twice: for the label, then for that. */
const pressed = (e: MouseEvent): Element => {
  const on = e.target as Element;
  return on.closest('label')?.control ?? on.closest('a, button, [role]') ?? on;
};
/** What the learner sees there: its words, and whether it is on. */
const looks = (el: Element) => [el.textContent, el.ariaChecked, el.ariaPressed, el.ariaExpanded].join();

interface Tap {
  time: number;
  x: number;
  y: number;
  el: Element;
  looked: string;
  /** Where that was on the screen. For the Practice page's big card, the whole of it. */
  box: DOMRect;
  /** Where the words on that card were. */
  bubble?: DOMRect;
}
let last: Tap | undefined;

/**
 * Drops the second tap of a double tap when something else has come under the finger since the first: the next question
 * in the place of the button that brought it, or "Next" in the place of an answer. It was never meant for that.
 */
export function steadyTaps(): void {
  document.addEventListener('click', (e) => {
    if (!e.detail) return; // the keyboard, or a script
    const el = pressed(e);
    if (last && e.timeStamp - last.time < SOON && Math.hypot(e.clientX - last.x, e.clientY - last.y) < NEAR && (el !== last.el || looks(el) !== last.looked)) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const card = el.closest('.start > *');
    last = {
      time: e.timeStamp, x: e.clientX, y: e.clientY, el, looked: looks(el),
      box: (card ?? el).getBoundingClientRect(), bubble: card?.querySelector('.fbubble')?.getBoundingClientRect(),
    };
  }, true);
}

/** Has a screen that a tap has just opened grow out of what was tapped, with the words that were there moving to their new place. */
export function growFromTap(screen: Element): (() => void) | undefined {
  if (!last || performance.now() - last.time > 1000 || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const { box, bubble } = last;
  const moves: Animation[] = [];
  const move = (el: Element, from: Keyframe, to: Keyframe) => moves.push(el.animate([from, to], { duration: 420, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)' }));
  // Measured as the first frame is drawn: until then the app's bars may still be making way.
  const frame = requestAnimationFrame(() => {
    const { top, right, bottom, left } = screen.getBoundingClientRect();
    const from = [box.top - top, right - box.right, bottom - box.bottom, box.left - left].map((n) => `${Math.max(0, n)}px`).join(' ');
    move(screen, { clipPath: `inset(${from} round 24px)` }, { clipPath: 'inset(0px round 0px)' });
    const words = screen.querySelector('.fbubble');
    if (bubble && words) {
      const to = words.getBoundingClientRect();
      const transformOrigin = '0 0';
      move(words, { transformOrigin, transform: `translate(${bubble.left - to.left}px, ${bubble.top - to.top}px) scale(${bubble.width / to.width})` }, { transformOrigin, transform: 'none' });
    }
    // That frame takes the longest to draw, so the moving waits for the next one.
    moves.forEach((m) => m.pause());
    requestAnimationFrame(() => moves.forEach((m) => m.play()));
  });
  return () => cancelAnimationFrame(frame);
}
