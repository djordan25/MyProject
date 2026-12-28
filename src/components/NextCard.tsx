import { EdIcon } from 'editorial-ui';
import { goLink, type NextUp } from '../lib/nextUp';
import { topicStarted, trackRank } from '../lib/path';
import { useProgress } from '../lib/progress';
import Emblem from './Emblem';
import LessonMeter from './LessonMeter';
import StartCard from './StartCard';

/** The next step on the path, colored as the feed colors it: a lesson blue, a challenge or an exam dark. `where` is the place of a lesson or a challenge on it. */
export default function NextCard({ next, where }: { next: NextUp; where: string }) {
  const p = useProgress();
  const started = next.kind === 'topic' && topicStarted(p, next.topic);
  const { eyebrow, title, line, button } =
    next.kind === 'topic'
      ? { eyebrow: started ? 'You are here' : p.xp ? 'Next lesson' : 'Start here', title: next.topic.title, line: next.topic.summary, button: started ? 'Continue the lesson' : 'Start the lesson' }
      : next.kind === 'boss'
        ? { eyebrow: 'Section challenge', title: next.step.section.title, line: 'You have cleared every lesson in this section. Pass the challenge to move on.', button: 'Take the challenge' }
        : { eyebrow: 'Final exam', title: next.track.title, line: 'The exam draws on every lesson in the track. Score 80% to earn its seal.', button: 'Go to the exam' };
  return (
    <StartCard on={next.kind === 'topic' ? 'idea' : 'step'} label={`${eyebrow}: ${title}`} eyebrow={<>{eyebrow}<span className="flesson">{next.kind === 'exam' ? `All ${trackRank(p, next.track).total} steps cleared` : where}</span></>} to={goLink(next)} button={button}>
      <div className="start-head">
        <h2 className={title.length > 28 ? 'long' : undefined}>{title}</h2>
        <div className="fart">
          {next.kind === 'topic' ? <Emblem topic={next.topic} size={64} /> : <EdIcon name={next.kind === 'boss' ? 'Swords' : 'GraduationCap'} size="xl" aria-hidden />}
        </div>
      </div>
      {started ? <LessonMeter topic={next.topic} /> : <p className="flead">{line}</p>}
    </StartCard>
  );
}
