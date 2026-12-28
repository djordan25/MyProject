import type { ReactNode } from 'react';
import { EdIcon, type EdIconName } from 'editorial-ui';
import { TEST_OUT } from '../lib/path';
import { setting } from '../lib/setting';

const shown = setting('apologetics-path-help', ['yes', 'no'], 'yes');

const Point = ({ icon, title, children }: { icon: EdIconName; title: string; children: ReactNode }) => (
  <li><EdIcon name={icon} size="md" aria-hidden /><div><strong>{title}</strong><p>{children}</p></div></li>
);

/** How the path works and how to use it: open until it has been put away once, and a tap away after that. */
export default function PathHelp() {
  const open = shown.use() === 'yes';
  return (
    <section className={`path-help${open ? ' open' : ''}`}>
      <h2>
        <button type="button" aria-expanded={open} aria-controls="path-help" onClick={() => shown.set(open ? 'no' : 'yes')}>
          <EdIcon name="CircleHelp" size="md" aria-hidden /> <span>How the path works</span> <EdIcon name="ChevronDown" size="sm" aria-hidden />
        </button>
      </h2>
      <div id="path-help" className="fold">
        <div inert={!open}>
          <ol>
            <Point icon="Flame" title="Do Today every day">Today’s cards walk you along the path, a few minutes at a time, and bring back what you’d otherwise forget. If that’s all you do, you’ll still get to the end.</Point>
            <Point icon="Map" title="Go further when you have time">Continue, above, gives you the next cards of the same lesson. What you do here counts for Today, so you won’t be asked twice.</Point>
            <Point icon="Check" title="Clear a lesson to open the next">Read it, answer its objections, and get 80% of its questions right. A section ends with a challenge, and a track with an exam.</Point>
            <Point icon="SkipForward" title="Skip what you know">Score {Math.round(100 * TEST_OUT)}% on a lesson’s quiz and it’s cleared by itself. Tap any open lesson on the road to find its quiz.</Point>
          </ol>
        </div>
      </div>
    </section>
  );
}
