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

/**
 * Drops the second tap of a double tap when something else has come under the finger since the first: the next question
 * in the place of the button that brought it, or "Next" in the place of an answer. It was never meant for that.
 */
export function steadyTaps(): void {
  let last: { time: number; x: number; y: number; el: Element; looked: string } | undefined;
  document.addEventListener('click', (e) => {
    if (!e.detail) return; // the keyboard, or a script
    const el = pressed(e);
    if (last && e.timeStamp - last.time < SOON && Math.hypot(e.clientX - last.x, e.clientY - last.y) < NEAR && (el !== last.el || looks(el) !== last.looked)) {
      e.preventDefault();
      e.stopPropagation();
    } else last = { time: e.timeStamp, x: e.clientX, y: e.clientY, el, looked: looks(el) };
  }, true);
}
