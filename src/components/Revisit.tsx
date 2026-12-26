import { Link } from 'react-router-dom';
import { getTopic, type Topic } from '../content';
import type { Turn } from './Round';

/** Links to the lessons behind what was missed, the most missed first. */
export default function Revisit({ turns }: { turns: Turn[] }) {
  const missed = new Map<Topic, number>();
  for (const { card, right } of turns) {
    const topic = 'topicId' in card && !right ? getTopic(card.topicId) : undefined;
    if (topic) missed.set(topic, (missed.get(topic) ?? 0) + 1);
  }
  const lessons = [...missed].sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (!lessons.length) return null;
  return (
    <div className="frevisit">
      <p>{lessons.length === 1 ? 'Lesson' : 'Lessons'} to go back to</p>
      <ul>{lessons.map(([t]) => <li key={t.id}><Link replace to={`/topic/${t.id}`}>{t.title}</Link></li>)}</ul>
    </div>
  );
}
