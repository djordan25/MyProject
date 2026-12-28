import type { Topic } from '../content';
import { coverOf, ENOUGH_ASKED, lessonShare } from '../lib/feed';
import { useProgress } from '../lib/progress';

/** How far through a lesson the learner is, in a bar and in words. It takes the color of the text around it. */
export default function LessonMeter({ topic }: { topic: Topic }) {
  const p = useProgress();
  const c = coverOf(p, topic);
  const share = Math.round(100 * lessonShare(p, topic));
  return (
    <div className="lmeter">
      <div role="progressbar" aria-label={`Progress through ${topic.title}`} aria-valuenow={share} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${share}%` }} /></div>
      <p>{c.parts} of {topic.lesson.length} parts read · {c.objections} of {topic.objections.length} objections answered · {Math.min(c.asked, ENOUGH_ASKED)} of {ENOUGH_ASKED} questions</p>
    </div>
  );
}
