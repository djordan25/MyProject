import { topics } from '../content';
import { dueItems, dueTotal, dueVerses } from '../lib/due';
import { currentStreak, DAILY_GOAL, daysPracticed, levelOf, LEVELS, objectionScore, useProgress, xpToday } from '../lib/progress';
import ProgressBar from './ProgressBar';
import StartCard from './StartCard';

/** Where the learner stands: level and points, today, the run of days, and what they can answer. Its button reviews what is due. */
export default function Standing() {
  const p = useProgress();
  const level = levelOf(p.xp);
  const today = xpToday(p);
  const streak = currentStreak(p);
  const solid = topics.flatMap((t) => t.objections).filter((o) => objectionScore(p, o.id) === 1).length;
  const due = dueTotal(dueItems(topics, p)) + dueVerses(p).length;
  return (
    <StartCard on="finish" label="Your standing" eyebrow={`Level ${level.index + 1}`} to={due ? '/due' : '/'} button={due ? `Review what’s due · ${due}` : 'Go to today’s cards'}>
      <h2>{level.name}</h2>
      <div className="standing">
        <ProgressBar value={level.fraction} label="Progress to the next level" />
        <p>{p.xp} points{level.next !== null && ` · ${level.next - p.xp} to ${LEVELS[level.index + 1].name}`}</p>
      </div>
      <div className="ftally">
        <div><b>{today}</b><span>{today >= DAILY_GOAL ? 'points today, goal met' : `of ${DAILY_GOAL} points today`}</span></div>
        {streak
          ? <div><b>{streak}</b><span>day{streak === 1 ? '' : 's'} in a row{p.freezes > 0 && <><br />1 freeze held</>}</span></div>
          : <div><b>{daysPracticed(p)}</b><span>of the last 7 days</span></div>}
        <div><b>{solid}</b><span>objection{solid === 1 ? '' : 's'} solid</span></div>
      </div>
      {!due && <p className="fnote">Nothing is due for review. What you practice comes back here when it is time.</p>}
    </StartCard>
  );
}
