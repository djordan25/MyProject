/**
 * Movement for a feed card whose contents change after a tap. What was already there glides to its new place, and what
 * is new rises in, one piece after another, so that nothing jumps.
 */

/** The pieces that move by themselves. Lists are left out because their items move instead. */
const PIECES = '.fmid > :not(.fopts, .fkeys), .fopts > *, .fkeys > *, .ffoot > :not(.frate, .ftiles), .frate > *, .ftiles > *';
const EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const MOVE = 440;
const RISE = 420;
/** New pieces wait for the old ones to make room, then follow each other this far apart. */
const WAIT = 110;
const STEP = 65;
/** The buttons at the foot come in close together, so that no one waits for them. */
const FOOT = { wait: 190, step: 30 };

interface Before {
  box: DOMRect;
  text: string | null;
  /** The speech bubble also changes size, so a copy of its words is kept to fade out. */
  copy?: HTMLElement;
}

const still = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const running = new WeakMap<HTMLElement, Animation[]>();

/** Call as a tap lands on a card, before it changes. The movement starts in the next frame, if anything did change. */
export function glide(card: HTMLElement): void {
  if (still() || !card.animate) return;
  const pieces = () => Array.from(card.querySelectorAll<HTMLElement>(PIECES));
  const top = card.getBoundingClientRect();
  const before = new Map<HTMLElement, Before>(
    pieces().map((el) => [el, { box: el.getBoundingClientRect(), text: el.textContent, copy: el.matches('.fbubble') ? (el.cloneNode(true) as HTMLElement) : undefined }]),
  );
  requestAnimationFrame(() => {
    // Whatever was still moving is measured where it had got to, then let go.
    running.get(card)?.forEach((a) => a.cancel());
    const now = card.getBoundingClientRect();
    const made: Animation[] = [];
    const play = (el: Element, frames: Keyframe[], duration: number, delay = 0) => {
      const a = el.animate(frames, { duration, delay, easing: EASE, fill: 'backwards' });
      made.push(a);
      return a;
    };
    let fresh = 0;
    let foot = 0;
    for (const { el, box } of pieces().map((el) => ({ el, box: el.getBoundingClientRect() }))) {
      const was = before.get(el);
      // The line above the buttons is one element whose words change, so new words count as new.
      if (!was || (el.matches('.fask') && was.text !== el.textContent)) {
        play(el, [{ opacity: 0, transform: el.matches('.freply') ? 'translateY(22px) scale(0.96)' : 'translateY(16px)' }, { opacity: 1, transform: 'none' }], RISE, el.closest('.ffoot') ? FOOT.wait + FOOT.step * foot++ : WAIT + STEP * fresh++);
        continue;
      }
      const dx = was.box.left - top.left - (box.left - now.left);
      const dy = was.box.top - top.top - (box.top - now.top);
      const grown = was.copy !== undefined && Math.abs(was.box.height - box.height) > 1;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && !grown) continue;
      const from = `translate(${dx}px, ${dy}px)`;
      if (!grown) {
        play(el, [{ transform: from }, { transform: 'none' }], MOVE);
        continue;
      }
      // The bubble's box shrinks to its new size while its large words give way to the small ones.
      el.style.transformOrigin = '0 0';
      play(el, [{ transform: `${from} scale(${was.box.width / box.width}, ${was.box.height / box.height})` }, { transform: 'none' }], MOVE);
      if (el.firstElementChild) play(el.firstElementChild, [{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], MOVE);
      const ghost = was.copy!;
      ghost.setAttribute('aria-hidden', 'true');
      ghost.classList.add('fghost');
      Object.assign(ghost.style, { left: `${box.left - now.left}px`, top: `${box.top - now.top}px`, width: `${was.box.width}px`, height: `${was.box.height}px` });
      card.append(ghost);
      const fade = play(ghost, [{ opacity: 1, transform: from }, { opacity: 0, transform: `translate(${dx * 0.4}px, ${dy * 0.4}px)`, offset: 0.45 }, { opacity: 0, transform: 'none' }], MOVE);
      fade.onfinish = fade.oncancel = () => ghost.remove();
    }
    if (made.length) running.set(card, made);
  });
}
